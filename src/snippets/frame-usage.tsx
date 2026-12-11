import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

export const ShippingSection = () => (
  <Frame>
    <FrameHeader>
      <FrameTitle>Shipping</FrameTitle>
      <FrameDescription>Where orders leave from.</FrameDescription>
    </FrameHeader>
    <FramePanel>Leeds warehouse, dispatch at 16:00</FramePanel>
    <FrameFooter>Changed on 2 December 2026</FrameFooter>
  </Frame>
);
