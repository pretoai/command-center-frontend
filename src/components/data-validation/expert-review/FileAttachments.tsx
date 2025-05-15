
import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PaperclipIcon, Upload, X } from "lucide-react";

interface FileAttachmentsProps {
  files: File[];
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;
}

export const FileAttachments: React.FC<FileAttachmentsProps> = ({
  files,
  setFiles,
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prevFiles => [...prevFiles, ...newFiles]);
    }
  };

  const handleRemoveFile = (indexToRemove: number) => {
    setFiles(prevFiles => prevFiles.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div>
      <Label htmlFor="attachments">Attachments</Label>
      <div className="mt-1 space-y-2">
        <div className="flex items-center">
          <Input
            id="attachments"
            type="file"
            onChange={handleFileChange}
            className="hidden"
          />
          <Label 
            htmlFor="attachments" 
            className="flex items-center justify-center w-full p-2 border border-dashed rounded-md cursor-pointer hover:bg-muted/50 transition-colors"
          >
            <div className="flex flex-col items-center">
              <Upload className="h-5 w-5 mb-1 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Click to upload relevant files</span>
            </div>
          </Label>
        </div>
        
        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-2 border rounded-md">
                <div className="flex items-center">
                  <PaperclipIcon className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="text-sm truncate max-w-xs">{file.name}</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={() => handleRemoveFile(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
