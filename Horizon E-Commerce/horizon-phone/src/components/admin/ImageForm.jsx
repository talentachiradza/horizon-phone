import React, { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { UploadCloud, Image, XCircle, Loader2 } from 'lucide-react';

const ImageForm = ({ onImagesChange, initialImages = [] }) => {
  const { toast } = useToast();
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
    onImagesChange(files); 
  };

  const handleRemoveImage = (index) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    onImagesChange(newFiles); 
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Product Images</h3>
      </div>

      <div className="relative border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
        <input
          type="file"
          multiple
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center justify-center text-gray-500">
          <Image className="h-8 w-8 mb-2" />
          <p className="text-sm font-medium">Drag and drop images here, or click to browse</p>
          <p className="text-xs">Supports JPG, PNG, WEBP, etc.</p>
        </div>
      </div>

      {(initialImages.length > 0 || selectedFiles.length > 0) && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {initialImages.map((img) => (
            <div key={img.id} className="relative group">
              <img src={img.imageUrl} alt="Product" className="rounded-md w-full h-auto object-cover" />
              <button
                type="button"
                className="absolute top-1 right-1 text-red-500 bg-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <XCircle className="h-4 w-4" />
              </button>
            </div>
          ))}
          {selectedFiles.map((file, index) => (
            <div key={index} className="relative group">
              <img src={URL.createObjectURL(file)} alt="Preview" className="rounded-md w-full h-auto object-cover" />
              <button
                type="button"
                onClick={() => handleRemoveImage(index)}
                className="absolute top-1 right-1 text-red-500 bg-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <XCircle className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageForm;