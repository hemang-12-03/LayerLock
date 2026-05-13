import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlgorithmPipeline } from './AlgorithmPipeline';
import { Algorithm, encryptWithAlgorithm, decryptWithAlgorithm, generateKey } from '@/lib/crypto';
import { Lock, Unlock, Copy, Download, Key, Upload } from 'lucide-react';
import { toast } from 'sonner';

export function EncryptionWorkspace() {
  const [pipeline, setPipeline] = useState<Algorithm[]>([]);
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [encryptionKey, setEncryptionKey] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');

  const needsKey = pipeline.some((algo) =>
    ['aes', 'des', 'tripledes', 'blowfish', 'rc4', 'rabbit', 'vigenere'].includes(algo.type)
  );

  const handleGenerateKey = () => {
    const key = generateKey();
    setEncryptionKey(key);
    toast.success('Key generated successfully');
  };

  const handleProcess = async () => {
    if (!inputText && !file) {
      toast.error('Please provide input text or upload a file');
      return;
    }

    if (pipeline.length === 0) {
      toast.error('Please add at least one algorithm to the pipeline');
      return;
    }

    if (needsKey && !encryptionKey) {
      toast.error('Encryption key required for selected algorithms');
      return;
    }

    try {
      let result = inputText;

      if (mode === 'encrypt') {
        for (const algo of pipeline) {
          result = encryptWithAlgorithm(result, algo.type, encryptionKey);
        }
        toast.success('Encryption completed successfully');
      } else {
        for (const algo of [...pipeline].reverse()) {
          result = decryptWithAlgorithm(result, algo.type, encryptionKey);
        }
        toast.success('Decryption completed successfully');
      }

      setOutputText(result);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Operation failed');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    toast.success('Copied to clipboard');
  };

  const handleDownload = () => {
    const blob = new Blob([outputText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${mode}ed_output.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('File downloaded');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      const reader = new FileReader();
      reader.onload = (event) => {
        setInputText(event.target?.result as string);
      };
      reader.readAsText(uploadedFile);
      toast.success('File loaded successfully');
    }
  };

  return (
    <div className="space-y-6">
      <AlgorithmPipeline pipeline={pipeline} onChange={setPipeline} />

      <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
        <Tabs value={mode} onValueChange={(v) => setMode(v as 'encrypt' | 'decrypt')}>
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="encrypt" className="gap-2">
              <Lock className="h-4 w-4" />
              Complicate
            </TabsTrigger>
            <TabsTrigger value="decrypt" className="gap-2">
              <Unlock className="h-4 w-4" />
              Resolve
            </TabsTrigger>
          </TabsList>

          <TabsContent value={mode} className="space-y-4">
            {needsKey && (
              <div className="space-y-2">
                <Label htmlFor="key" className="flex items-center gap-2 text-foreground">
                  <Key className="h-4 w-4" />
                  Encryption Key
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="key"
                    type="password"
                    placeholder="Enter or generate encryption key"
                    value={encryptionKey}
                    onChange={(e) => setEncryptionKey(e.target.value)}
                    className="flex-1 bg-background/50"
                  />
                  {mode === 'encrypt' && (
                    <Button onClick={handleGenerateKey} variant="outline">
                      Generate
                    </Button>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="input" className="text-foreground">Input</Label>
              <div className="space-y-2">
                <Textarea
                  id="input"
                  placeholder={`Enter text to ${mode}...`}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[150px] bg-background/50 font-mono text-sm"
                />
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2" asChild>
                    <label>
                      <Upload className="h-4 w-4" />
                      Upload File
                      <input
                        type="file"
                        className="hidden"
                        onChange={handleFileUpload}
                        accept=".txt,.json,.xml"
                      />
                    </label>
                  </Button>
                  {file && (
                    <span className="text-sm text-muted-foreground flex items-center">
                      {file.name}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <Button
              onClick={handleProcess}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
              size="lg"
            >
              {mode === 'encrypt' ? (
                <>
                  <Lock className="h-4 w-4" />
                  Complicate
                </>
              ) : (
                <>
                  <Unlock className="h-4 w-4" />
                Resolve
                </>
              )}
            </Button>

            {outputText && (
              <div className="space-y-2">
                <Label htmlFor="output" className="text-foreground">Output</Label>
                <div className="relative">
                  <Textarea
                    id="output"
                    value={outputText}
                    readOnly
                    className="min-h-[150px] bg-background/50 font-mono text-sm"
                  />
                  <div className="flex gap-2 mt-2">
                    <Button onClick={handleCopy} variant="outline" size="sm" className="gap-2">
                      <Copy className="h-4 w-4" />
                      Copy
                    </Button>
                    <Button onClick={handleDownload} variant="outline" size="sm" className="gap-2">
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}