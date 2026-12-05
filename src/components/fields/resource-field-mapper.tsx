import { ResourceFieldConfig } from "@/types/resource";
import { DateField, DateTimeField, TimeField } from "./date/date-fields-client";
import {
  TextField,
  EmailField,
  NumberField,
  PasswordField,
  TextareaField,
  BooleanField,
} from "./basic/basic-fields-client";
import {
  SelectField,
  MultiSelectField,
  RelationField,
  AsyncRelationField,
} from "./selection/selection-fields-client";

type Props = {
  field: ResourceFieldConfig;
  fieldProps: {
    label: string;
    value: any;
    onChange: (...event: any[]) => void;
    disabled: boolean;
    required: boolean | undefined;
    error: string | undefined;
  };
  options: {
    label: string;
    value: string;
  }[];
};

export const FieldMapper = ({ field, fieldProps, options }: Props) => {
  switch (field.type) {
    case "text":
      return <TextField {...fieldProps} />;

    case "email":
      return <EmailField {...fieldProps} />;

    case "number":
      return <NumberField {...fieldProps} value={fieldProps.value ?? ""} />;

    case "password":
      return <PasswordField {...fieldProps} />;

    case "textarea":
      return <TextareaField {...fieldProps} />;

    case "boolean":
      return <BooleanField {...fieldProps} value={!!fieldProps.value} />;

    case "select":
      return (
        <SelectField
          {...fieldProps}
          value={fieldProps.value ?? ""}
          options={options}
        />
      );

    case "multi-select":
      return (
        <MultiSelectField
          {...fieldProps}
          value={fieldProps.value ?? []}
          options={options}
        />
      );

    case "relation":
      return (
        <RelationField
          {...fieldProps}
          value={fieldProps.value ?? null}
          options={options}
        />
      );

    case "async-relation":
      if (!field.loadOptions) {
        throw new Error(`Field "${field.name}" requires loadOptions`);
      }

      return (
        <AsyncRelationField
          {...fieldProps}
          value={fieldProps.value ?? null}
          loadOptions={field.loadOptions}
        />
      );

    case "date":
      return <DateField {...fieldProps} value={fieldProps.value ?? ""} />;

    case "datetime":
      return <DateTimeField {...fieldProps} value={fieldProps.value ?? ""} />;

    case "time":
      return <TimeField {...fieldProps} value={fieldProps.value ?? ""} />;

    case "custom": {
      if (!field.component) {
        throw new Error(`Custom field "${field.name}" requires a component`);
      }

      const CustomComponent = field.component;

      return <CustomComponent {...fieldProps} {...field.componentProps} />;
    }

    default:
      return <></>;
  }
};
