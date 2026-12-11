import { useState } from 'react'
import { cn } from '@/shared/utils/cn'

const STEP_BACKGROUNDS = [
  '/assets/tutorial-step1.svg',
  '/assets/tutorial-step2.svg',
  '/assets/tutorial-step3.svg',
  '/assets/tutorial-step4.svg',
  '/assets/tutorial-step5.svg',
]

const TOTAL = STEP_BACKGROUNDS.length

interface HomeTutorialProps {
  onDone: () => void
}

export default function HomeTutorial({ onDone }: HomeTutorialProps) {
  const [step, setStep] = useState(0)
  const isFirst = step === 0
  const isLast = step === TOTAL - 1

  const handleNext = () => {
    if (isLast) {
      onDone()
    } else {
      setStep((s) => s + 1)
    }
  }

  const handlePrev = () => {
    setStep((s) => s - 1)
  }

  return (
    <div className="fixed inset-0 z-50">
      {/* Figma screenshot as full-screen background */}
      <img
        src={STEP_BACKGROUNDS[step]}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* Interactive overlay */}
      <div className="absolute inset-0 flex flex-col">
        {/* 건너뛰기 */}
        <div className="flex justify-end px-5 pt-14">
          <button onClick={onDone} className="text-white font-bold text-sm">
            건너뛰기
          </button>
        </div>

        <div className="flex-1" />

        {/* Dot indicators + navigation buttons */}
        <div className="px-5 pb-10 flex flex-col gap-4">
          <div className="flex items-center justify-center gap-2">
            {Array.from({ length: TOTAL }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-[7px] h-[7px] rounded-full border border-white',
                  i === step ? 'bg-white' : 'bg-transparent',
                )}
              />
            ))}
          </div>

          {isFirst ? (
            <button
              onClick={handleNext}
              className="w-full h-[52px] rounded-xl bg-white text-[#202021] font-bold text-sm"
            >
              다음
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="h-[52px] w-[104px] rounded-xl bg-[#202021] text-white font-bold text-sm shrink-0"
              >
                이전
              </button>
              <button
                onClick={handleNext}
                className="h-[52px] flex-1 rounded-xl bg-white text-[#202021] font-bold text-sm"
              >
                다음
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
