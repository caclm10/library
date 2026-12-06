import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const steps = ["Book Information", "Reading Details", "Review & Save"];

type Props = {
    currentStep: number;
    onStepChange: (step: number) => void;
};

export default function Stepper({ currentStep, onStepChange }: Props) {
    const reduceMotion = useReducedMotion();

    return (
        <div className="relative py-2">
            <div className="absolute left-[16.666%] right-[16.666%] top-6 h-0.5 bg-border">
                <motion.div
                    className="h-full bg-primary"
                    initial={false}
                    animate={{
                        width: `${(currentStep / 2) * 100}%`,
                    }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.3,
                        ease: "easeInOut",
                    }}
                />
            </div>

            <div className="relative grid grid-cols-3">
                {steps.map((label, index) => {
                    const active = index === currentStep;
                    const completed = index < currentStep;

                    return (
                        <button
                            key={label}
                            type="button"
                            disabled={index >= currentStep}
                            onClick={() => onStepChange(index)}
                            aria-current={active ? "step" : undefined}
                            className="flex flex-col items-center gap-2"
                        >
                            <span
                                className={`flex size-8 items-center justify-center rounded-full text-xs font-semibold ${
                                    reduceMotion
                                        ? ""
                                        : "transition-colors duration-200"
                                } ${
                                    active || completed
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-secondary text-muted-foreground"
                                } ${active ? "ring-4 ring-ring/20" : ""}`}
                            >
                                {completed ? (
                                    <Check className="size-4" />
                                ) : (
                                    index + 1
                                )}
                            </span>

                            <span
                                className={`text-center text-xs ${
                                    active
                                        ? "font-semibold text-foreground"
                                        : "text-muted-foreground"
                                }`}
                            >
                                {label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
