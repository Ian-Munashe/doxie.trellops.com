"use client";

import { useState } from "react";
import { useFormik } from "formik";
import { addToast } from "@heroui/react";
import {
  Card,
  CardBody,
  Button,
  Tabs,
  Tab,
  Link,
} from "@heroui/react";
import {
  HiOutlineDocumentText,
  HiOutlineGlobeAlt,
  HiOutlineArrowLeft,
  HiOutlineEye,
} from "react-icons/hi";

import { useGlobalState } from "@/stores";
import { Footer } from "@/components/navigation";
import { TextField, TextAreaField } from "@/components/inputs";
import { convertHtmlToPdfAction } from "@/app/actions/conversion";

import { HTMLValidation, URLValidation } from "@/lib/validations";

export default function HtmlToPdfPage() {
  const { setIsProgress } = useGlobalState();
  const [selectedTab, setSelectedTab] = useState("html");

  const formik = useFormik({
    initialValues: {
      url: "",
      content: "",
    },
    validationSchema: selectedTab === "html" ? HTMLValidation : URLValidation,
    onSubmit: async (values) => {
      const inputContent = selectedTab === "html" ? values.content : values.url;

      setIsProgress(true);
      try {
        const result = await convertHtmlToPdfAction(inputContent, {
          title: "doxie-conversion",
          printBackground: true,
        });

        if (!result.success || !result.data) {
          throw new Error(result.error || "Conversion failed");
        }

        const blob = new Blob([result.data as BlobPart], {
          type: result.mimeType,
        });
        const objectUrl = window.URL.createObjectURL(blob);
        window.open(objectUrl, "_blank");

        addToast({
          title: "Success",
          description: "Document opened in new tab!",
          color: "success",
        });
      } catch (error: any) {
        console.error(error);
        addToast({
          title: "Conversion Failed",
          description: error.message || "An error occurred during conversion.",
          color: "danger",
        });
      } finally {
        setIsProgress(false);
      }
    },
  });

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-8 max-w-6xl mx-auto">
      <div className="w-full flex justify-start mb-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-default-500 hover:text-primary transition-colors font-poppins"
        >
          <HiOutlineArrowLeft className="text-xl" />
          <span className="font-medium">Back to Dashboard</span>
        </Link>
      </div>
      <div className="text-center mb-16 space-y-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-6xl">🐾</span>
          <h1 className="text-6xl font-medium tracking-tight bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent font-poppins">
            HTML to PDF
          </h1>
        </div>
        <p className="text-xl text-default-600 max-w-2xl mx-auto">
          Convert high-fidelity HTML content or live websites into
          professional-grade PDF documents.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
        <Card
          className="border-none bg-card backdrop-blur-md rounded-[2.5rem] lg:col-span-2"
          shadow="none"
        >
          <CardBody className="p-8 space-y-8">
            <Tabs
              variant="solid"
              color="primary"
              selectedKey={selectedTab}
              onSelectionChange={(key) => setSelectedTab(key as string)}
              classNames={{
                tabList:
                  "bg-default-100/50 dark:bg-default-100/10 p-1 rounded-full",
                cursor: "rounded-full bg-white dark:bg-white",
                tab: "h-10 font-poppins px-6",
                tabContent: "group-data-[selected=true]:text-black font-medium",
              }}
            >
              <Tab
                key="html"
                title={
                  <div className="flex items-center gap-2">
                    <HiOutlineDocumentText className="text-lg" />
                    <span>HTML Code</span>
                  </div>
                }
              />
              <Tab
                key="url"
                title={
                  <div className="flex items-center gap-2">
                    <HiOutlineGlobeAlt className="text-lg" />
                    <span>Web URL</span>
                  </div>
                }
              />
            </Tabs>
            <div className="space-y-4">
              {selectedTab === "html" ? (
                <TextAreaField
                  formik={formik}
                  name="content"
                  label="Enter HTML Content"
                  placeholder="<html><body><h1>Hello Doxie!</h1></body></html>"
                  className="w-full font-poppins"
                  minRows={25}
                  variant="flat"
                  isRequired={false}
                  classNames={{
                    inputWrapper:
                      "bg-default-100/50 dark:bg-default-100/10 rounded-[2rem] p-6",
                  }}
                />
              ) : (
                <TextField
                  formik={formik}
                  name="url"
                  label="Enter Website URL"
                  placeholder="https://example.com"
                  variant="flat"
                  type="url"
                  isRequired={false}
                  classNames={{
                    inputWrapper:
                      "bg-default-100/50 dark:bg-default-100/10 rounded-full h-14 px-6",
                  }}
                />
              )}
            </div>
          </CardBody>
        </Card>
        <div className="flex flex-col gap-8">
          <Card
            className="border-none bg-primary/10 backdrop-blur-md rounded-[2.5rem]"
            shadow="none"
          >
            <CardBody className="p-8 flex flex-col items-center justify-center text-center space-y-6">
              <div className="p-4 bg-primary/20 rounded-full text-primary">
                <HiOutlineEye className="text-4xl" />
              </div>
              <Button
                fullWidth
                color="primary"
                radius="full"
                onPress={() => formik.handleSubmit()}
                className="font-poppins font-medium h-12"
              >
                Preview in New Tab
              </Button>
            </CardBody>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
