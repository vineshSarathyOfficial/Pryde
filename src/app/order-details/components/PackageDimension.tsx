'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import UnitToggleBtn from '../../components/UnitToggleBtn';
import InfoIcon from '../../assests/info-icon.svg';
import { useMobileCheck } from '../../hooks/useMobileCheck';
import { useOrderDetailsStore } from '@/app/store/useOrderDetailsStore';

export default function PackageDimensionComponent({ onNext }: { onNext: () => void }) {
  const {
    packageDimensionLWH,
    packageDimensionFT,
    measurementUnit,
    setMeasurementUnit,
    setPackageDimensionLWH,
    setPackageDimensionFT
  } = useOrderDetailsStore();

  const isCm = measurementUnit === 'cm';
  const dimensions = isCm ? packageDimensionLWH : packageDimensionFT;
  const setDimensions = isCm ? setPackageDimensionLWH : setPackageDimensionFT;

  const [kg, setKg] = useState(dimensions.weight ? String(dimensions.weight) : '');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const isMobile = useMobileCheck();

  useEffect(() => {
    setKg(dimensions.weight ? String(dimensions.weight) : '');
  }, [dimensions.weight]);

  const isFormValid = () => {
    const hasDimensionErrors = isCm
      ? (errors.length && errors.length !== '') || (errors.width && errors.width !== '') || (errors.height && errors.height !== '')
      : (errors.ftInch && errors.ftInch !== '');
    const hasWeightError = (errors.weight && errors.weight !== '');

    const areCmDimensionsFilled =
      isCm &&
      (dimensions.length ?? 0) > 0 &&
      (dimensions.width ?? 0) > 0 &&
      (dimensions.height ?? 0) > 0;

    const areFtInchDimensionsFilled =
      !isCm &&
      ((dimensions.feet ?? 0) > 0 || (dimensions.inch ?? 0) > 0);

    const isWeightFilled = (dimensions.weight ?? 0) > 0;

    return (
      !hasDimensionErrors &&
      !hasWeightError &&
      (isCm ? areCmDimensionsFilled : areFtInchDimensionsFilled) &&
      isWeightFilled
    );
  };

const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
  const value = Number(e.target.value);
  const name = field;

  if (isCm) {
    // cm validation
    if (value < 10 || value > 40) {
      setErrors((prev) => ({ ...prev, [name]: "Value must be between 10 and 40 cm" }));
    } else {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    setDimensions({ ...dimensions, [field]: value });
  } else {
    // ft/in validation → convert back to cm for check
    const newDims = { ...dimensions, [field]: value };
    const cmValue = (newDims.feet || 0) * 30.48 + (newDims.inch || 0) * 2.54;

    if (cmValue < 10 || cmValue > 40) {
      setErrors((prev) => ({ ...prev, ftInch: "Value must be between 0ft 4in and 1ft 4in" }));
    } else {
      setErrors((prev) => ({ ...prev, ftInch: "" }));
    }
    setDimensions(newDims);
  }
};

const renderDimensionInputs = () => {
  if (isCm) {
    return (
      <>
        <div className="flex flex-col">
          <input
            type="number"
            placeholder="L"
            className={`pryde-dim-input ${errors.length ? 'border-red-500' : ''}`}
            value={dimensions.length || ''}
            onChange={handleChange('length')}
          />
          
        </div>

        <div className="flex flex-col">
          <input
            type="number"
            placeholder="B"
            className={`pryde-dim-input ${errors.width ? 'border-red-500' : ''}`}
            value={dimensions.width || ''}
            onChange={handleChange('width')}
          />
        </div>

        <div className="flex flex-col">
          <input
            type="number"
            placeholder="H"
            className={`pryde-dim-input ${errors.height ? 'border-red-500' : ''}`}
            value={dimensions.height || ''}
            onChange={handleChange('height')}
          />
        </div>
      </>
    );
  } else {
    return (
      <div className="flex flex-col">
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Ft"
            className={`pryde-dim-input ${errors.ftInch ? 'border-red-500' : ''}`}
            value={dimensions.feet || ''}
            onChange={handleChange('feet')}
          />
          <input
            type="number"
            placeholder="In"
            className={`pryde-dim-input ${errors.ftInch ? 'border-red-500' : ''}`}
            value={dimensions.inch || ''}
            onChange={handleChange('inch')}
          />
        </div>
        
      </div>
    );
  }
};

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const value = Number(inputValue);

    setDimensions({ ...dimensions, weight: value });
    setKg(inputValue);

    if (inputValue === '') {
      setErrors((prev) => ({ ...prev, weight: '' }));
    } else if (value < 0.1) {
      setErrors((prev) => ({ ...prev, weight: 'Minimum weight allowed is 0.1kgs' }));
    } else if (value > 20) {
      setErrors((prev) => ({ ...prev, weight: 'Maximum weight allowed is 20kgs' }));
    } else {
      setErrors((prev) => ({ ...prev, weight: '' }));
    }
  };

  const renderWeightInput = () => {
    return (
      <div className="flex flex-wrap mb-2 relative">
        <input
          type="number"
          step="0.1"
          value={dimensions.weight || ''}
          onChange={handleWeightChange}
          onBlur={() => {
            if (dimensions.weight === undefined || dimensions.weight === null || dimensions.weight < 0.1 || dimensions.weight > 20) {
              setErrors((prev) => ({ ...prev, weight: 'Value must be between 0.1 and 20 kgs' }));
            } else {
              setErrors((prev) => ({ ...prev, weight: '' }));
            }
          }}
          placeholder="0.00"
          className={`pryde-weight-input ${errors.weight ? 'border-red-500' : ''}`}
        />
        <button className="absolute right-0 pryde-weight-btn">kgs</button>
      </div>
    );
  };

  const renderInfoNote = (fontSize = '12px') => (
    <div className="flex gap-2 mt-1 mb-4 items-start">
      <Image src={InfoIcon} alt="info" />
      <span style={{ fontWeight: 500, fontSize, color: '#8B8888' }}>
        Shipping charges will be determined based on package dimensions and weight, whichever is higher.
      </span>
    </div>
  );

 

  return (
    <div className={`flex flex-col ${isMobile ? 'h-[calc(100vh-150px)] p-4' : 'h-full'}`}>
      <h2 className={`${isMobile ? 'text-2xl' : 'text-xl'} font-bold mb-1`}>{isMobile ? 'Choose Package Weight' : 'Package Dimensions'}</h2>

      <div className="flex flex-wrap gap-4">{renderDimensionInputs()}</div>
          {isCm && (errors.length || errors.width || errors.height) && <span className="text-red-500 text-sm">{errors.length || errors.width || errors.height}</span>}
          {!isCm && errors.ftInch && <span className="text-red-500 text-sm">{errors.ftInch}</span>}



      <div className="flex my-4">
        <UnitToggleBtn unit={measurementUnit} setUnit={setMeasurementUnit} />
      </div>

      <h2 className={`${isMobile ? 'text-2xl' : 'text-xl'} font-bold mb-1`}>Enter Package Weight</h2>
      {renderWeightInput()}
      {renderInfoNote(isMobile ? '12px' : '16px')}
      {errors.weight && <span className="text-red-500 text-sm">{errors.weight}</span>}

      <div className={`${isMobile ? 'mt-auto pt-1' : 'flex justify-end mt-auto pt-1'}`}>
        <button
          onClick={() => {
            if (isFormValid()) {
              onNext();
            }
          }}
          disabled={!isFormValid()}
          className={`${
            isMobile
              ? 'w-full bg-black text-white py-3 rounded-lg text-lg font-semibold'
              : `pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${isFormValid() ? '' : 'hidden'}`
          } ${!isFormValid() ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
