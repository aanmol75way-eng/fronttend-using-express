import z from "zod";

export const applicationSchema = z.object({
    userName: z
        .string()
        .min(3, "Name must be at least 3 characters"),

    userEmail: z
        .string()
        .email("Invalid email address"),

    bugImage: z
        .custom<FileList>((files) => files instanceof FileList, {
            message: "Image is required",
        })
        .refine((files: FileList) => files.length === 1, {
            message: "Image is required",
        })
        .refine((files: FileList) => files[0].size <= 2_000_000, {
            message: "Max image size is 2MB",
        })
        .refine(
            (files: FileList) =>
                ["image/jpeg", "image/png", "image/jpg"].includes(files[0].type),
            {
                message: "Only JPG / PNG images allowed",
            }
        ),
});
export interface ApplicationFormState {
    userName: string;
    userEmail: string;
}
export type ApplicationFormData = z.infer<typeof applicationSchema>;
