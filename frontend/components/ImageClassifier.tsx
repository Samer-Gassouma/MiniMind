'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { classifyImage, type ImageClassificationResponse } from '@/lib/api';

export function ImageClassifier() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<ImageClassificationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setResult(null);
    }
  };

  const handleClassify = async () => {
    if (!file || loading) return;

    setLoading(true);
    try {
      const response = await classifyImage(file);
      setResult(response);
    } catch (error) {
      console.error('Error classifying image:', error);
      alert('Failed to classify image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Image Classification</CardTitle>
          <CardDescription>
            Upload an image to analyze its properties and learn about image recognition
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="image-upload">Upload an image</Label>
            <input
              id="image-upload"
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
            />
          </div>

          {preview && (
            <div className="space-y-2">
              <Label>Preview</Label>
              <div className="border rounded-lg p-4 bg-muted/50">
                <img
                  src={preview}
                  alt="Preview"
                  className="max-w-full h-auto max-h-64 mx-auto rounded"
                />
              </div>
            </div>
          )}

          <Button
            onClick={handleClassify}
            disabled={loading || !file}
            className="w-full"
          >
            {loading ? 'Analyzing...' : 'Analyze Image'}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-3">Image Information</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Dimensions</div>
                  <div className="text-lg font-semibold">
                    {result.image_info.width} × {result.image_info.height}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Format</div>
                  <div className="text-lg font-semibold">{result.image_info.format}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Aspect Ratio</div>
                  <div className="text-lg font-semibold">{result.image_info.aspect_ratio}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Shape</div>
                  <div className="text-lg font-semibold">{result.image_info.shape}</div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-3">Color Analysis</h4>
              <div className="space-y-2">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Dominant Color</div>
                  <div className="text-lg font-semibold capitalize">{result.analysis.dominant_color}</div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-3">
                  <div>
                    <div className="text-sm text-muted-foreground">Red</div>
                    <div className="text-lg font-semibold">{result.analysis.average_rgb.red}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Green</div>
                    <div className="text-lg font-semibold">{result.analysis.average_rgb.green}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Blue</div>
                    <div className="text-lg font-semibold">{result.analysis.average_rgb.blue}</div>
                  </div>
                </div>
                <div className="mt-3">
                  <div
                    className="w-full h-8 rounded border"
                    style={{
                      backgroundColor: `rgb(${result.analysis.average_rgb.red}, ${result.analysis.average_rgb.green}, ${result.analysis.average_rgb.blue})`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">How it works:</h4>
              <p className="text-sm text-muted-foreground mb-2">
                <strong>Model:</strong> {result.model_info.type}
              </p>
              <p className="text-sm text-muted-foreground mb-2">
                <strong>Method:</strong> {result.model_info.method}
              </p>
              <p className="text-sm text-muted-foreground mb-2">
                {result.model_info.educational_note}
              </p>
              <p className="text-sm text-muted-foreground">
                {result.explanation}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

