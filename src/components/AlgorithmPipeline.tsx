import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Algorithm, AVAILABLE_ALGORITHMS } from '@/lib/crypto';
import { Plus, X, MoveUp, MoveDown } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface AlgorithmPipelineProps {
  pipeline: Algorithm[];
  onChange: (pipeline: Algorithm[]) => void;
}

export function AlgorithmPipeline({ pipeline, onChange }: AlgorithmPipelineProps) {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<string>('');

  const addAlgorithm = () => {
    if (!selectedAlgorithm) return;
    const algo = AVAILABLE_ALGORITHMS.find(a => a.id === selectedAlgorithm);
    if (algo) {
      onChange([...pipeline, algo]);
      setSelectedAlgorithm('');
    }
  };

  const removeAlgorithm = (index: number) => {
    onChange(pipeline.filter((_, i) => i !== index));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newPipeline = [...pipeline];
    [newPipeline[index - 1], newPipeline[index]] = [newPipeline[index], newPipeline[index - 1]];
    onChange(newPipeline);
  };

  const moveDown = (index: number) => {
    if (index === pipeline.length - 1) return;
    const newPipeline = [...pipeline];
    [newPipeline[index], newPipeline[index + 1]] = [newPipeline[index + 1], newPipeline[index]];
    onChange(newPipeline);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'encoding':
        return 'bg-primary/20 text-primary border-primary/40';
      case 'symmetric':
        return 'bg-crypto-success/20 text-crypto-success border-crypto-success/40';
      case 'asymmetric':
        return 'bg-crypto-warning/20 text-crypto-warning border-crypto-warning/40';
      case 'cipher':
        return 'bg-accent/20 text-accent-foreground border-accent/40';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Encryption Pipeline</h3>
          <Badge variant="outline" className="text-primary">
            {pipeline.length} algorithm{pipeline.length !== 1 ? 's' : ''}
          </Badge>
        </div>

        <div className="flex gap-2">
          <Select value={selectedAlgorithm} onValueChange={setSelectedAlgorithm}>
            <SelectTrigger className="flex-1 bg-background/50">
              <SelectValue placeholder="Select algorithm to add" />
            </SelectTrigger>
            <SelectContent>
              {AVAILABLE_ALGORITHMS.map((algo) => (
                <SelectItem key={algo.id} value={algo.id}>
                  <div className="flex items-center gap-2">
                    <span>{algo.name}</span>
                    <span className="text-xs text-muted-foreground">({algo.category})</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={addAlgorithm} disabled={!selectedAlgorithm} size="icon">
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {pipeline.length > 0 ? (
          <div className="space-y-2">
            {pipeline.map((algo, index) => (
              <div
                key={`${algo.id}-${index}`}
                className="flex items-center gap-2 p-3 rounded-lg bg-secondary/30 border border-border/50 animate-slide-in"
              >
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-sm font-medium text-muted-foreground">
                    {index + 1}.
                  </span>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{algo.name}</div>
                    <div className="text-xs text-muted-foreground">{algo.description}</div>
                  </div>
                  <Badge className={getCategoryColor(algo.category)}>
                    {algo.category}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    className="h-8 w-8"
                  >
                    <MoveUp className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => moveDown(index)}
                    disabled={index === pipeline.length - 1}
                    className="h-8 w-8"
                  >
                    <MoveDown className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeAlgorithm(index)}
                    className="h-8 w-8 text-destructive hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground border-2 border-dashed border-border/50 rounded-lg">
            No algorithms in pipeline. Add algorithms to start.
          </div>
        )}
      </div>
    </Card>
  );
}
