import React, { Fragment, useMemo } from "react";
import { Textarea, TextAreaProps, cn } from "@heroui/react";

const getValueByPath = (object: any, path: string) =>
  path?.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), object);

interface Props {
  formik: any;
  isRequired?: boolean;
  icon?: React.ReactNode;
  variant?: "underlined" | "bordered" | "faded" | "flat";
}

export type TextAreaFieldProps = Props &
  Omit<TextAreaProps, "name"> & {
    [key: string]: any;
  };

export const TextAreaField: React.FC<TextAreaFieldProps> = ({
  isRequired = true,
  ...props
}: TextAreaFieldProps) => {
  const meta = useMemo(() => {
    const error = getValueByPath(props.formik?.errors, props.name);
    const touched = getValueByPath(props.formik?.touched, props.name);
    return {
      error,
      touched,
      errorMessage: typeof error === "string" ? error : undefined,
    };
  }, [props.formik?.errors, props.formik?.touched, props.name]);

  const value = getValueByPath(props.formik?.values, props.name);

  return (
    <Textarea
      {...props}
      variant={props.variant ?? "underlined"}
      startContent={props.icon || props.startContent}
      onChange={props.formik.handleChange}
      onBlur={props.formik.handleBlur}
      value={value ?? ""}
      errorMessage={meta.errorMessage}
      isInvalid={Boolean(meta.error && meta.touched)}
      classNames={{
        ...props.classNames,
        input: cn("placeholder:text-gray-400", props.classNames?.input),
        inputWrapper: cn(
          "group-data-[focus=true]:after:bg-brand-red",
          props.classNames?.inputWrapper
        ),
      }}
      label={
        <Fragment>
          {props.label}{" "}
          {isRequired ? <span className="text-danger">*</span> : ""}
        </Fragment>
      }
    />
  );
};
