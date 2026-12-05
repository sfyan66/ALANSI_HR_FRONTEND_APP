export const defaultErrorMessages = {
  stringMessage: {
    type: "Must be a string",
    minLength: "Must contain at least {{limit}} characters",
    maxLength: "Must contain no more than {{limit}} characters",
    pattern: "Invalid format",
    format: "Invalid format",
  },

  numberMessage: {
    type: "Must be a number",
    minimum: "Must be greater than or equal to {{limit}}",
    maximum: "Must be less than or equal to {{limit}}",
    exclusiveMinimum: "Must be greater than {{limit}}",
    exclusiveMaximum: "Must be less than {{limit}}",
    multipleOf: "Must be a multiple of {{multipleOf}}",
  },

  integerMessage: {
    type: "Must be an integer",
    minimum: "Must be greater than or equal to {{limit}}",
    maximum: "Must be less than or equal to {{limit}}",
  },

  booleanMessage: {
    type: "Must be a boolean",
  },

  dateMessage: {
    type: "Must be a valid date",
    format: "Must be a valid date",
  },

  enumMessage: {
    type: "Invalid value",
  },

  objectMessage: {
    type: "Must be an object",
  },

  arrayMessage: {
    type: "Must be an array",
    minItems: "Must contain at least {{limit}} items",
    maxItems: "Must contain no more than {{limit}} items",
    uniqueItems: "Items must be unique",
  },

  requiredMessage: "This field is required",

  additionalPropertiesMessage: "Unknown field",

  defaultMessage: "Invalid value",
} as const;
