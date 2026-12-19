import { z } from "zod";

/** A card number: 12 to 19 digits that pass the Luhn check. Spaces and dashes are allowed. */
export const cardNumberSchema = z.creditCard();
