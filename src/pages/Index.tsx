import { EncryptionWorkspace } from '@/components/EncryptionWorkspace';
import { Shield, Lock, Layers, Zap } from 'lucide-react';
import { Card } from '@/components/ui/card';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="h-12 w-12 text-primary animate-glow-pulse" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-crypto-success bg-clip-text text-transparent">
              Layerlock
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Advanced Multi-Algorithm Encryption Platform
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-primary/20">
                <Layers className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Algorithm Chaining</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Chain multiple encryption algorithms in sequence for enhanced security
            </p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-crypto-success/50 transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-crypto-success/20">
                <Lock className="h-6 w-6 text-crypto-success" />
              </div>
              <h3 className="font-semibold text-foreground">Zero-Knowledge</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              All encryption happens client-side. No data ever leaves your device
            </p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-crypto-warning/50 transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-crypto-warning/20">
                <Zap className="h-6 w-6 text-crypto-warning" />
              </div>
              <h3 className="font-semibold text-foreground">Real-Time Processing</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Instant encryption and decryption with visual pipeline feedback
            </p>
          </Card>
        </div>

        {/* Main Workspace */}
        <EncryptionWorkspace />

        {/* Info Banner */}
        <Card className="p-6 bg-card/30 backdrop-blur-sm border-border/50">
          <div className="flex items-start gap-4">
            <Shield className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Security Notice</h3>
              <p className="text-sm text-muted-foreground">
                This platform uses industry-standard cryptographic libraries and performs all operations locally in your browser. 
                No encryption keys, plaintext, or ciphertext are ever transmitted to or stored on any server. 
                Always use strong, unique encryption keys and keep them secure.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Index;
