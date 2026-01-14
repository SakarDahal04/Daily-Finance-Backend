import { NextFunction, Request, Response } from "express";
import Party, { IParty } from "../models/Party.js";
import exceljs from "exceljs";
import { PanUserSchema, PanUserViaExcel } from "../schemas/panSchema.js";
import { ErrorCodes, HttpException } from "../exceptions/root.js";
import { UnableToSaveData } from "../exceptions/unableToSaveData.js";
import { BadRequestException } from "../exceptions/badRequest.js";

export const registerParty = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { partyName, panNumber, phoneNumber, address } = PanUserSchema.parse(
    req.body
  );

  const newParty = new Party({
    partyName,
    panNumber,
    phoneNumber,
    address,
  });
  await newParty.save();

  if (!newParty) {
    throw new UnableToSaveData(
      "Unable to save the party",
      ErrorCodes.INTERNAL_EXCEPTION
    );
  }

  res.status(201).json({
    partyName: newParty.partyName,
    panNumber: newParty.panNumber,
    phoneNumber: newParty.phoneNumber,
    address: newParty.address,
  });
};

export const getPartiesInfo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const partyList = await Party.find();
  res.status(200).json(partyList);
};

// Register the parties using the excel file with proper details line up.
export const registerViaExcel = async (req: Request, res: Response) => {
  const validatedFile = PanUserViaExcel.parse(req.file);

  if (!validatedFile) {
    throw new BadRequestException(
      "No file Uplaoded",
      ErrorCodes.BAD_REQUEST_EXCEPTION
    );
  }

  const workbook = new exceljs.Workbook();
  await workbook.xlsx.load(validatedFile.buffer as any);
  const worksheet = workbook.getWorksheet(1);

  const validParties: any[] = [];
  const validationErrors: any[] = []; // Errors from Zod

  worksheet?.eachRow({ includeEmpty: false }, (row, rowNumber) => {
    if (rowNumber > 1) {
      const rawData = {
        partyName: row.getCell(1).value?.toString().trim() || "",
        panNumber: row.getCell(2).value?.toString().trim() || "",
        address: row.getCell(3).value?.toString().trim() || "Not Available",
        phoneNumber: row.getCell(4).value?.toString().trim() || "0000000000",
      };

      // Validation from Zod
      const validation = PanUserSchema.safeParse(rawData);

      if (validation.success) {
        validParties.push(validation.data);
      } else {
        validationErrors.push({
          row: rowNumber,
          column: "Validation",
          message: validation.error.issues.map((i) => i.message).join(", "),
        });
      }
    }
  });

  if (validParties.length === 0) {
    throw new HttpException(
      "No valid data to import",
      ErrorCodes.NO_VALID_DATA_AVAILABLE,
      null,
      null
    );
  }

  if (validParties.length > 0) {
    try {
      await Party.ensureIndexes();
      await Party.insertMany(validParties, { ordered: false });

      // If we reach here, EVERY row in validParties was new and saved
      return res.status(200).json({
        message: "All valid rows imported successfully",
        successCount: validParties.length,
        validationErrors,
      });
    } catch (dbError: any) {
      // This block catches the "Duplicate" errors while still acknowledging the "Good" rows
      if (dbError.code === 11000 || dbError.name === "BulkWriteError") {
        // Map MongoDB's raw errors to a readable format
        const duplicateErrors =
          dbError.writeErrors?.map((err: any) => ({
            row: "Unknown (Bulk)", // DB doesn't easily map back to Excel row index
            message: `Duplicate data: ${Object.keys(err.keyPattern).join(
              ", "
            )} already exists.`,
          })) || [];

        return res.status(207).json({
          // 207 = Partial Success
          message: "Imported with some duplicates",
          successCount: dbError.result?.nInserted || 0,
          duplicateCount: duplicateErrors.length,
          duplicates: duplicateErrors,
          validationErrors, // Zod errors
        });
      }
      throw dbError; // Rethrow if it's not a duplicate error
    }
  }

  // If no valid parties were found at all
  return res.status(400).json({
    message: "No valid data to import",
    validationErrors,
  });
};
