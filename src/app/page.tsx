"use client";

import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Link,
  Button,
  Chip,
} from "@heroui/react";
import {
  HiOutlineDocumentText,
  HiOutlineCode,
  HiOutlineTemplate,
  HiOutlineBookOpen,
  HiOutlineSparkles,
} from "react-icons/hi";

const services = [
  {
    title: "HTML to PDF",
    description:
      "Convert high-fidelity HTML/CSS into professional PDF documents with precision rendering.",
    icon: <HiOutlineDocumentText className="text-4xl text-primary" />,
    status: "Active",
    link: "/services/html-pdf",
    color: "primary",
  },
  {
    title: "Markdown Universal",
    description:
      "Transform Markdown into HTML, PDF, or DOCX formats with customizable styles.",
    icon: <HiOutlineCode className="text-4xl text-secondary" />,
    status: "Roadmap",
    link: "/services/markdown",
    color: "secondary",
  },
  {
    title: "Templated Reports",
    description:
      "Map JSON/XML data to beautiful document templates using Liquid or Handlebars.",
    icon: <HiOutlineTemplate className="text-4xl text-success" />,
    status: "Roadmap",
    link: "/services/reports",
    color: "success",
  },
  {
    title: "Styled eBooks",
    description:
      "Turn plain text into screen-reader optimized and beautifully styled eBooks.",
    icon: <HiOutlineBookOpen className="text-4xl text-warning" />,
    status: "Roadmap",
    link: "/services/ebooks",
    color: "warning",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-8 max-w-6xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-6xl">🐾</span>
          <h1 className="text-6xl font-medium tracking-tight bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent font-poppins">
            Doxie
          </h1>
        </div>
        <p className="text-xl text-default-600 max-w-2xl mx-auto">
          The ultimate high-performance conversion engine. Modular DNA for
          universal text-to-file translation.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <Chip
            startContent={<HiOutlineSparkles />}
            variant="flat"
            color="primary"
          >
            v1.0.0
          </Chip>
          <Chip variant="flat" color="secondary">
            High Performance
          </Chip>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 w-full">
        {services.map((service, index) => (
          <Card
            key={index}
            className="border-none bg-card backdrop-blur-md rounded-[2.5rem]"
            shadow="none"
          >
            <CardHeader className="flex gap-4 p-8 pb-4">
              <div className="p-3 bg-default-200/50 dark:bg-default-100/10 rounded-2xl">
                {service.icon}
              </div>
              <div className="flex flex-col items-start">
                <p className="text-xl font-medium font-poppins">{service.title}</p>
                <Chip
                  size="sm"
                  variant="dot"
                  color={service.status === "Active" ? "success" : "default"}
                  className="mt-1"
                >
                  {service.status}
                </Chip>
              </div>
            </CardHeader>
            <CardBody className="px-8 py-6">
              <p className="text-default-500 leading-relaxed">
                {service.description}
              </p>
            </CardBody>
            <CardFooter className="px-8 pb-8 pt-4">
              <Button
                as={Link}
                href={service.link}
                color={service.status === "Active" ? "primary" : "default"}
                variant={service.status === "Active" ? "solid" : "flat"}
                className="w-full font-bold"
                radius="full"
                isDisabled={service.status !== "Active"}
              >
                {service.status === "Active" ? "Get Started" : "Coming Soon"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <footer className="mt-24 text-default-400 text-sm flex flex-col items-center gap-2">
        <p>© 2026 Doxie Conversion Engine by Trellops</p>
        <div className="flex gap-6">
          <Link
            href="https://github.com"
            size="sm"
            color="foreground"
            isExternal
          >
            GitHub
          </Link>
          <Link href="/docs" size="sm" color="foreground">
            Documentation
          </Link>
          <Link href="/api" size="sm" color="foreground">
            API Status
          </Link>
        </div>
      </footer>
    </div>
  );
}
