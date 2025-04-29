import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Upload } from 'lucide-react';
import { Label } from '../ui/label';
import { UploadResponse } from '@/services/productsService';
import { UseMutateAsyncFunction } from '@tanstack/react-query';

interface UploadAreaProps {
  onUpload: UseMutateAsyncFunction<UploadResponse, Error, File, unknown>;
  isProcessing: boolean;
}

export function UploadArea({ onUpload, isProcessing }: UploadAreaProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setIsUploading(true);

      try {
        await onUpload(selectedFile);
      } catch (error) {
        console.error('Error uploading file:', error);
      } finally {
        setIsUploading(false);
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center gap-4 rounded-lg p-6">
      <h1 className="font-light text-2xl">You can upload a CSV file</h1>
      <span className="font-extralight text-lg">Click on the button below</span>

      <div className="flex flex-col items-center gap-2">
        <Button
          onClick={handleButtonClick}
          disabled={isUploading || isProcessing}
        >
          <Upload className="mr-2 h-4 w-4" />
          Upload CSV
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        <div className="flex items-center gap-2 mt-2">
          {isUploading && (
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          )}
          <Label className="text-muted-foreground text-sm">
            {isProcessing ? '' : file ? file.name : 'No file selected'}
            {isProcessing &&
              'Your file was sucessfully uploaded, it is now being processed and data will be availabe within instants'}
          </Label>
        </div>
      </div>
    </div>
  );
}
