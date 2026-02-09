export const UPLOAD = {
  ACCEPTED_EXTENSIONS: [".md", ".json", ".yaml", ".yml"] as const,
  ACCEPTED_MIME_TYPES: [
    "text/markdown",
    "application/json",
    "text/yaml",
    "application/x-yaml",
    "text/plain",
  ] as const,
  MAX_FILE_SIZE_BYTES: 1_048_576,
} as const;
