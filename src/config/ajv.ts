import Ajv from "ajv";
import addErrors from "ajv-errors";
import addFormats from "ajv-formats";

const ajvInstance = new Ajv({
  allErrors: true,
  $data: true,
});

addFormats(ajvInstance);

// Accept both RFC 3339 date-time strings and HTML datetime-local input strings.
const DATETIME_LOCAL_OR_ISO_REGEX =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?$/;

ajvInstance.addFormat("date-time", {
  type: "string",
  validate: (value: string) => DATETIME_LOCAL_OR_ISO_REGEX.test(value),
});

export const ajv = addErrors(ajvInstance);
