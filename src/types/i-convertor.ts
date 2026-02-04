interface IConvertor {
  sourceFormat: string;
  targetFormat: string;
  convert(
    content: string,
    options?: IConversionOptions
  ): Promise<IConversionResult>;
}
