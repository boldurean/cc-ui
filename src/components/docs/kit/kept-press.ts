type Branch<Node> = { children: ArrayLike<Node>; parentElement: Node | null };

export const pathTo = <Node extends Branch<Node>>(top: Node, node: Node): readonly number[] => {
  const above = node.parentElement;
  if (node === top || above === null) return [];
  return [...pathTo(top, above), Array.from(above.children).indexOf(node)];
};

export const nodeAt = <Node extends Branch<Node>>(top: Node, path: readonly number[]) =>
  path.reduce<Node | undefined>((node, index) => node?.children[index], top);
