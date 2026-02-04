import { LuEye, LuEyeOff } from "react-icons/lu";
import { Input, InputProps, cn } from "@heroui/react";
import React, { Fragment, useMemo, useState } from "react";

const getValueByPath = (object: any, path: string) =>
  path?.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), object);

interface Props {
  formik: any;
  isRequired?: boolean;
  endContent?: React.ReactNode;
  startContent?: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "underlined" | "bordered" | "faded" | "flat";
  type?:
    | "text"
    | "password"
    | "email"
    | "number"
    | "tel"
    | "url"
    | "search"
    | "date"
    | "time"
    | "datetime-local"
    | "month"
    | "week";
}

export type TextFieldProps = Props &
  Omit<InputProps, "name" | "type"> & {
    [key: string]: any;
  };

export const TextField: React.FC<TextFieldProps> = ({
  isRequired = true,
  ...props
}: TextFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType =
    props.type === "password"
      ? showPassword
        ? "text"
        : "password"
      : props.type;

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
    <Input
      {...props}
      type={inputType}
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
      endContent={
        props.endContent ??
        (props.type === "password" && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              margin: 0,
              cursor: "pointer",
            }}
          >
            {showPassword ? (
              <LuEyeOff className="text-default-500" size={20} />
            ) : (
              <LuEye className="text-default-500" size={20} />
            )}
          </button>
        ))
      }
    />
  );
};
