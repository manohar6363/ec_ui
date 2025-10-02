'use client';

import { useAgent } from '@/contexts/AgentContext';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Bot } from 'lucide-react';

export function AgentToggle() {
  const { isAgentEnabled, toggleAgent } = useAgent();

  return (
    <div className="flex items-center space-x-2">
        <Bot className={`h-5 w-5 ${isAgentEnabled ? 'text-primary' : 'text-muted-foreground'}`} />
      <Label htmlFor="agent-mode" className="sr-only">AI Agent</Label>
      <Switch
        id="agent-mode"
        checked={isAgentEnabled}
        onCheckedChange={toggleAgent}
      />
    </div>
  );
}
