import { MicIcon, PaperclipIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Group } from '@/registry/default/ui/group';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/registry/default/ui/tooltip';

export function Group12() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor="message">Message</Label>
      <Group aria-label="Message composer" className="[--radius-lg:9999px] [--radius:9999rem]">
        <Group aria-label="Attachments">
          <Button aria-label="Attach file" size="icon" variant="outline">
            <PaperclipIcon aria-hidden="true" />
          </Button>
        </Group>
        <Group aria-label="Message input">
          <InputGroup>
            <InputGroupInput id="message" placeholder="e.g. B4 is ready" />
            <InputGroupAddon align="inline-end">
              <Tooltip>
                <TooltipTrigger
                  render={<Button aria-label="Voice mode" size="icon-xs" variant="ghost" />}
                >
                  <MicIcon aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent>Voice mode</TooltipContent>
              </Tooltip>
            </InputGroupAddon>
          </InputGroup>
        </Group>
      </Group>
    </div>
  );
}
