"use client";

import { Button, Link, Card, CardBody, Chip } from "@heroui/react";
import {
  HiOutlineHome,
  HiOutlineExclamationCircle,
  HiOutlineSparkles,
} from "react-icons/hi";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-8 max-w-6xl mx-auto">
      <div className="text-center mb-10 space-y-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-4xl">🐾</span>
          <h1 className="text-4xl font-medium tracking-tight bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent font-poppins">
            Doxie
          </h1>
        </div>
        <div className="flex gap-4 justify-center pt-1">
          <Chip
            startContent={<HiOutlineSparkles />}
            variant="flat"
            color="danger"
            size="sm"
          >
            Error 404
          </Chip>
        </div>
      </div>

      <Card
        className="border-none bg-card backdrop-blur-md rounded-[2.5rem] max-w-md w-full"
        shadow="none"
      >
        <CardBody className="p-10 flex flex-col items-center text-center space-y-6">
          <div className="p-5 bg-danger/10 rounded-4xl text-danger">
            <HiOutlineExclamationCircle className="text-5xl" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-medium tracking-tight text-default-900 font-poppins">
              Lost in the Yard?
            </h2>
            <p className="text-default-500 text-base leading-relaxed max-w-xs mx-auto">
              The page you are looking for has vanished into the digital void or
              never existed in the first place.
            </p>
          </div>

          <Button
            as={Link}
            href="/"
            color="primary"
            radius="full"
            className="font-bold px-8 w-full sm:w-auto"
            startContent={<HiOutlineHome className="text-lg" />}
          >
            Back to Safety
          </Button>
        </CardBody>
      </Card>

      <footer className="mt-24 text-default-400 text-sm flex flex-col items-center gap-2">
        <p>© 2026 Doxie Conversion Engine by Trellops</p>
      </footer>
    </div>
  );
}
