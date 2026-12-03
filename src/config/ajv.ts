import Ajv from "ajv";
import addErros from "ajv-errors";

export const ajv = addErros(
  new Ajv({
    allErrors: true,
    $data: true,
  }),
);
