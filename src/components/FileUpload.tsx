import React from "react";

export const FileUpload = () => {
  const [name, setName] = React.useState<string>("none");
  return (
    <div>
      <input
        data-testid="file"
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = (e.target as HTMLInputElement).files?.[0];
          setName(file ? file.name : "none");
        }}
      />
      <p aria-label="filename">{name}</p>
    </div>
  );
};
