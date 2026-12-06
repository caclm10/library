import Input from "../input";
import CoverUpload from "./cover-upload";
import type { BookFormProps } from "./types";

export default function BookInformation({
    data,
    errors,
    setData,
    existingCover,
}: BookFormProps) {
    return (
        <div className="flex flex-col gap-4">
            <CoverUpload
                value={data.cover}
                existingCover={existingCover}
                removeCover={data.remove_cover}
                error={errors.cover || errors.remove_cover}
                onChange={(file) => {
                    setData("cover", file);
                    setData("remove_cover", false);
                }}
                onRemove={() => {
                    setData("cover", null);
                    setData("remove_cover", Boolean(existingCover));
                }}
                onRestore={() => {
                    setData("cover", null);
                    setData("remove_cover", false);
                }}
            />

            <div className="border-t border-border" />

            <Input
                label="Book Title *"
                name="title"
                value={data.title}
                onChange={(e) => setData("title", e.target.value)}
                error={errors.title}
                placeholder="Enter book title"
                maxLength={255}
                required
            />

            <Input
                label="Author *"
                name="author"
                value={data.author}
                onChange={(e) => setData("author", e.target.value)}
                error={errors.author}
                placeholder="Author name"
                maxLength={255}
                required
            />

            <div className="flex flex-col gap-1.5">
                <Input
                    label="ISBN"
                    name="isbn"
                    value={data.isbn}
                    onChange={(e) => setData("isbn", e.target.value)}
                    error={errors.isbn}
                    placeholder="ISBN-10 or ISBN-13"
                />

                <p className="text-xs text-muted-foreground">
                    Optional. Enter the book's ISBN.
                </p>
            </div>

            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="description"
                    className="text-sm font-medium text-foreground"
                >
                    Description
                </label>

                <textarea
                    id="description"
                    name="description"
                    rows={4}
                    value={data.description}
                    onChange={(e) => setData("description", e.target.value)}
                    placeholder="Write a short description of the book..."
                    className={`w-full resize-y rounded-lg border bg-card px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/20 ${
                        errors.description
                            ? "border-red-500"
                            : "border-border focus:border-ring"
                    }`}
                />

                {errors.description && (
                    <p className="text-xs text-red-600">{errors.description}</p>
                )}
            </div>
        </div>
    );
}
