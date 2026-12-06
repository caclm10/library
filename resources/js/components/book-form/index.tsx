import { Link } from "@inertiajs/react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import Button from "../button";
import Stepper from "./stepper";
import BookInformation from "./book-information";
import ReadingDetails from "./reading-details";
import Review from "./review";

import type { BookFormData, BookFormErrors, BookFormProps } from "./types";

type Props = BookFormProps & {
    processing: boolean;
    onSubmit: () => void;
    submitLabel?: string;
    cancelHref?: string;
    onCancel?: () => boolean;
};

const steps = [
    {
        title: "Book Information",
        description: "Enter the basic details of your book.",
    },
    {
        title: "Reading Details",
        description: "Set your reading status and progress.",
    },
    {
        title: "Review & Save",
        description: "Make sure everything looks right before saving.",
    },
];

const variants = {
    enter: (direction: number) => ({
        x: direction * 28,
        opacity: 0,
    }),
    center: {
        x: 0,
        opacity: 1,
    },
    exit: (direction: number) => ({
        x: direction * -28,
        opacity: 0,
    }),
};

function validateStep(step: number, data: BookFormData): BookFormErrors {
    const errors: BookFormErrors = {};

    if (step === 0) {
        if (!data.title.trim()) {
            errors.title = "Book title is required.";
        } else if (data.title.length > 255) {
            errors.title = "Book title is too long.";
        }

        if (!data.author.trim()) {
            errors.author = "Author is required.";
        } else if (data.author.length > 255) {
            errors.author = "Author name is too long.";
        }

        const isbn = data.isbn.replace(/[\s-]/g, "");

        if (isbn && !/^(\d{9}[\dXx]|\d{13})$/.test(isbn)) {
            errors.isbn = "Enter a valid ISBN-10 or ISBN-13 format.";
        }
    }

    if (step === 1) {
        const total = Number(data.total_pages);
        const current = Number(data.current_page);

        if (!Number.isInteger(total) || total <= 0) {
            errors.total_pages = "Total pages must be a positive integer.";
        }

        if (
            data.current_page === "" ||
            !Number.isInteger(current) ||
            current < 0
        ) {
            errors.current_page =
                "Current page must be a non-negative integer.";
        } else if (current > total) {
            errors.current_page = "Current page cannot exceed total pages.";
        }

        if (data.status === "to_read" && current !== 0) {
            errors.current_page = "A book marked To Read must start at page 0.";
        }

        if (data.status === "completed" && current !== total) {
            errors.current_page = "A completed book must reach the last page.";
        }
    }

    return errors;
}

export default function BookForm({
    data,
    errors,
    setData,
    existingCover,
    processing,
    onSubmit,
    submitLabel = "Save Book",
    cancelHref = "/books",
    onCancel,
}: Props) {
    const [step, setStep] = useState(0);
    const [direction, setDirection] = useState(1);
    const [localErrors, setLocalErrors] = useState<BookFormErrors>({});

    const reduceMotion = useReducedMotion();

    const formProps: BookFormProps = {
        data,
        existingCover,
        setData: changeField,
        errors: {
            ...errors,
            ...localErrors,
        },
    };

    function changeField<K extends keyof BookFormData>(
        key: K,
        value: BookFormData[K],
    ) {
        setData(key, value);

        setLocalErrors((previous) => {
            const next = { ...previous };
            delete next[key];
            return next;
        });
    }

    function goToStep(target: number) {
        if (target < 0 || target > 2 || target === step) {
            return;
        }

        setDirection(target > step ? 1 : -1);
        setLocalErrors({});
        setStep(target);
    }

    function continueStep() {
        const validationErrors = validateStep(step, data);

        setLocalErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        goToStep(step + 1);
    }

    function submit() {
        for (const target of [0, 1]) {
            const validationErrors = validateStep(target, data);

            if (Object.keys(validationErrors).length > 0) {
                goToStep(target);
                setLocalErrors(validationErrors);
                return;
            }
        }

        onSubmit();
    }

    useEffect(() => {
        if (
            errors.title ||
            errors.author ||
            errors.isbn ||
            errors.description ||
            errors.cover ||
            errors.remove_cover
        ) {
            setDirection(-1);
            setStep(0);
        } else if (
            errors.total_pages ||
            errors.current_page ||
            errors.status ||
            errors.is_favorite
        ) {
            setDirection(-1);
            setStep(1);
        }
    }, [errors]);

    return (
        <div className="flex flex-col gap-6">
            <Stepper currentStep={step} onStepChange={goToStep} />

            <motion.div
                layout={!reduceMotion}
                transition={{
                    layout: {
                        duration: reduceMotion ? 0 : 0.28,
                        ease: "easeInOut",
                    },
                }}
                className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
            >
                <div className="overflow-hidden">
                    <AnimatePresence
                        mode="wait"
                        initial={false}
                        custom={direction}
                    >
                        <motion.div
                            key={step}
                            custom={direction}
                            variants={reduceMotion ? undefined : variants}
                            initial={reduceMotion ? false : "enter"}
                            animate="center"
                            exit={reduceMotion ? undefined : "exit"}
                            transition={{
                                duration: reduceMotion ? 0 : 0.14,
                                ease: "easeInOut",
                            }}
                            className="flex flex-col gap-5 p-5 sm:p-6"
                        >
                            <div className="flex flex-col gap-1.5 border-b border-border pb-4">
                                <span className="text-[10px] font-semibold tracking-wider text-muted-foreground">
                                    STEP {step + 1} OF 3
                                </span>

                                <h2 className="text-lg font-semibold text-foreground">
                                    {steps[step].title}
                                </h2>

                                <p className="text-sm text-muted-foreground">
                                    {steps[step].description}
                                </p>
                            </div>

                            {step === 0 && <BookInformation {...formProps} />}

                            {step === 1 && <ReadingDetails {...formProps} />}

                            {step === 2 && (
                                <Review
                                    data={data}
                                    existingCover={existingCover}
                                    onEdit={goToStep}
                                />
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <motion.div
                    layout="position"
                    className="flex items-center justify-between gap-3 border-t border-border px-5 py-4 sm:px-6"
                >
                    {step === 0 ? (
                        <Link
                            href={cancelHref}
                            onBefore={onCancel}
                            className="inline-flex h-9 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                        >
                            Cancel
                        </Link>
                    ) : (
                        <button
                            type="button"
                            disabled={processing}
                            onClick={() => goToStep(step - 1)}
                            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50"
                        >
                            <ArrowLeft className="size-4" />
                            Back
                        </button>
                    )}

                    {step < 2 ? (
                        <Button type="button" onClick={continueStep}>
                            Continue
                            <ArrowRight className="size-4" />
                        </Button>
                    ) : (
                        <Button
                            type="button"
                            processing={processing}
                            processingText="Saving..."
                            onClick={submit}
                        >
                            <Check className="size-4" />
                            {submitLabel}
                        </Button>
                    )}
                </motion.div>
            </motion.div>

            <p className="text-center text-xs text-muted-foreground">
                Your information is preserved as you move between steps.
            </p>
        </div>
    );
}
