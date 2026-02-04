import { object, string } from "yup";

const URLValidation = object().shape({
  url: string().url("Invalid URL").required("URL is required"),
});

const HTMLValidation = object().shape({
  html: string().min(10, "HTML must be at least 10 characters").required("HTML is required"),
});

export { URLValidation, HTMLValidation };