'use client';

import { LaptopIcon, NetworkIcon, PhoneIcon, PrinterIcon, RouterIcon } from 'lucide-react';
import { Badge } from '@/registry/default/ui/badge';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

const down = <Badge variant="error">Down</Badge>;

export function Tree12() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Network, floor 2</CardTitle>
      </CardHeader>
      <CardPanel className="min-h-80 px-2 pb-2">
        <Tree aria-label="Network" defaultOpen={['router', 'switch-1', 'switch-2']}>
          <TreeItem end="10.4.2.1" icon={<RouterIcon />} label="Router" value="router">
            <TreeItem end="10.4.2.2" icon={<NetworkIcon />} label="Switch 1" value="switch-1">
              <TreeItem end="10.4.2.31" icon={<LaptopIcon />} label="Desk 14" value="desk-14" />
              <TreeItem end="10.4.2.32" icon={<PhoneIcon />} label="Phone 214" value="phone-214" />
            </TreeItem>
            <TreeItem end={down} icon={<NetworkIcon />} label="Switch 2" value="switch-2">
              <TreeItem end={down} icon={<PrinterIcon />} label="Printer 3" value="printer-3" />
              <TreeItem end={down} icon={<LaptopIcon />} label="Desk 15" value="desk-15" />
            </TreeItem>
          </TreeItem>
        </Tree>
      </CardPanel>
    </Card>
  );
}
