"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import UnitToggleBtn from "../../components/UnitToggleBtn";
import InfoIcon from "../../assests/info-icon.svg";
import { useMobileCheck } from "../../hooks/useMobileCheck";
import { useOrderDetailsStore } from "@/app/store/useOrderDetailsStore";

export default function PackageDimensionComponent({
  onNext,
}: {
  onNext: () => void;
}) {
  const {
    packageDimensionLWH,
    packageDimensionFT,
    measurementUnit,
    setMeasurementUnit,
    setPackageDimensionLWH,
    setPackageDimensionFT,
  } = useOrderDetailsStore();

  const isCm = measurementUnit === "cm";
  const dimensions = packageDimensionLWH;
  const setDimensions = setPackageDimensionLWH;

  const [kg, setKg] = useState(
    dimensions.weight ? String(dimensions.weight) : "",
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const isMobile = useMobileCheck();

  useEffect(() => {
    setKg(dimensions.weight ? String(dimensions.weight) : "");
  }, [dimensions.weight]);

  const isFormValid = () => {
    const hasDimensionErrors = isCm
      ? (errors.length && errors.length !== "") ||
        (errors.width && errors.width !== "") ||
        (errors.height && errors.height !== "")
      : errors.ftInch && errors.ftInch !== "";
    const hasWeightError = errors.weight && errors.weight !== "";

    const areCmDimensionsFilled =
      isCm &&
      (dimensions.length ?? 0) > 0 &&
      (dimensions.width ?? 0) > 0 &&
      (dimensions.height ?? 0) > 0;

    const areFtInchDimensionsFilled =
      !isCm &&
      (dimensions.length ?? 0) > 0 &&
      (dimensions.width ?? 0) > 0 &&
      (dimensions.height ?? 0) > 0;

    const isWeightFilled = (dimensions.weight ?? 0) > 0;

    return (
      !hasDimensionErrors &&
      !hasWeightError &&
      (isCm ? areCmDimensionsFilled : areFtInchDimensionsFilled) &&
      isWeightFilled
    );
  };

  const handleChange =
    (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = Number(e.target.value);
      const name = field;
      const newDims = { ...dimensions, [field]: value };
      // console.log(newDims)
      if (isCm) {
        if (value < 10 || value > 40) {
          setErrors((prev) => ({
            ...prev,
            [name]: "Value must be between 10 and 40 cm",
          }));
        } else {
          setErrors((prev) => ({ ...prev, [name]: "" }));
        }
      } else {
        const cmValue = value * 2.54;
        if (cmValue < 10 || cmValue > 41) {
          // 4 inches = 10.16 cm, 17 inches = 40.18 cm
          setErrors((prev) => ({
            ...prev,
            ftInch: "Value must be between 4 inches and 16 inches",
          }));
        } else {
          setErrors((prev) => ({ ...prev, ftInch: "" }));
        }
      }
      setDimensions(newDims);
    };

  const renderDimensionInputs = () => {
    type DimensionField = keyof typeof dimensions;
    const inputFields: { field: DimensionField; placeholder: string }[] = [
      { field: "length", placeholder: isCm ? "L" : "L" },
      { field: "width", placeholder: isCm ? "B" : "B" },
      { field: "height", placeholder: isCm ? "H" : "H" },
    ];

    return (
      <>
        {inputFields.map((input, index) => (
          <div className="flex flex-col" key={index}>
            <input
              type="number"
              placeholder={input.placeholder}
              className={`pryde-dim-input ${errors[input.field] || errors.ftInch ? "border-red-500" : ""}`}
              value={dimensions[input.field] || ""}
              onChange={handleChange(input.field)}
            />
          </div>
        ))}
      </>
    );
  };

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const value = Number(inputValue);

    setDimensions({ ...dimensions, weight: value });
    setKg(inputValue);

    if (inputValue === "") {
      setErrors((prev) => ({ ...prev, weight: "" }));
    } else if (value < 0.1) {
      setErrors((prev) => ({
        ...prev,
        weight: "Minimum weight allowed is 0.1kgs",
      }));
    } else if (value > 20) {
      setErrors((prev) => ({
        ...prev,
        weight: "Maximum weight allowed is 20kgs",
      }));
    } else {
      setErrors((prev) => ({ ...prev, weight: "" }));
    }
  };

  const renderWeightInput = () => {
    return (
      <div className="relative mb-2 flex flex-wrap">
        <input
          type="number"
          step="0.1"
          value={dimensions.weight || ""}
          onChange={handleWeightChange}
          onBlur={() => {
            if (
              dimensions.weight === undefined ||
              dimensions.weight === null ||
              dimensions.weight < 0.1 ||
              dimensions.weight > 20
            ) {
              setErrors((prev) => ({
                ...prev,
                weight: "Value must be between 0.1 and 20 kgs",
              }));
            } else {
              setErrors((prev) => ({ ...prev, weight: "" }));
            }
          }}
          placeholder="0.00"
          className={`pryde-weight-input ${errors.weight ? "border-red-500" : ""}`}
        />
        <button className="pryde-weight-btn absolute right-0">kgs</button>
      </div>
    );
  };

  const renderInfoNote = (fontSize = "12px") => (
    <div className="mt-1 mb-4 flex items-start gap-2">
      <Image src={InfoIcon} alt="info" />
      <span style={{ fontWeight: 500, fontSize, color: "#8B8888" }}>
        Shipping charges will be determined based on package dimensions and
        weight, whichever is higher.
      </span>
    </div>
  );

  return (
    <div
      className={`flex flex-col ${isMobile ? "h-[calc(100vh-180px)] p-4" : "h-full"}`}
    >
      <div className="overflow-y-auto">
        <h2 className={`${isMobile ? "text-2xl" : "text-xl"} mb-1 font-bold text-black`}>
          Package Dimensions
        </h2>

        <div className="flex flex-wrap gap-4">{renderDimensionInputs()}</div>

        <div className="my-4 mt-4 flex">
          <UnitToggleBtn unit={measurementUnit} setUnit={setMeasurementUnit} />
        </div>
        {isCm && (errors.length || errors.width || errors.height) && (
          <span className="text-sm text-red-500">
            {errors.length || errors.width || errors.height}
          </span>
        )}
        {!isCm && errors.ftInch && (
          <span className="text-sm text-red-500">{errors.ftInch}</span>
        )}

        <h2 className={`${isMobile ? "text-2xl" : "text-xl"} mb-1 font-bold text-black`}>
          Enter Package Weight
        </h2>
        {renderWeightInput()}
        {renderInfoNote(isMobile ? "12px" : "16px")}
        {errors.weight && (
          <span className="text-sm text-red-500">{errors.weight}</span>
        )}
      </div>
      <div
        className={`${isMobile ? "mt-auto pt-1" : "mt-auto flex justify-end pt-1"}`}
      >
        <button
          onClick={() => {
            if (isFormValid()) {
              onNext();
            }
          }}
          disabled={!isFormValid()}
          className={`${
            isMobile
              ? "w-full rounded-lg bg-black py-3 text-lg font-semibold text-white"
              : `pryde-next-btn rounded-lg bg-black px-6 py-2 text-white hover:bg-gray-800 ${isFormValid() ? "" : "hidden"}`
          } ${!isFormValid() ? "cursor-not-allowed opacity-50" : ""}`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
