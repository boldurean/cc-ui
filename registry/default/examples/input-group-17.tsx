'use client';

import { ArrowUpIcon, PlusIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '@/registry/default/ui/input-group';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

export function InputGroup17() {
  return (
    <Field>
      <FieldLabel>Message to support</FieldLabel>
      <InputGroup>
        <InputGroupTextarea placeholder="e.g. Rack B4 has no power" />
        <InputGroupAddon align="block-end">
          <Menu>
            <Tooltip>
              <TooltipTrigger
                render={
                  <MenuTrigger
                    render={
                      <Button
                        aria-label="Attach"
                        className="rounded-full"
                        size="icon-sm"
                        variant="ghost"
                      />
                    }
                  >
                    <PlusIcon aria-hidden="true" />
                  </MenuTrigger>
                }
              />
              <TooltipPopup>Attach</TooltipPopup>
            </Tooltip>
            <MenuPopup align="start">
              <MenuItem>Photo</MenuItem>
              <MenuItem>File</MenuItem>
              <MenuItem>Order</MenuItem>
              <MenuItem>Device</MenuItem>
            </MenuPopup>
          </Menu>
          <InputGroupText className="ml-auto">Goes to Fergal</InputGroupText>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button aria-label="Send" className="rounded-full" size="icon-sm" variant="default">
                  <ArrowUpIcon aria-hidden="true" />
                </Button>
              }
            />
            <TooltipPopup>Send</TooltipPopup>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
