import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';

const drawerMixinBreakpoint = (current, content) => `
    ${mixinBreakpoint(current, content)}
    ${['xxs', 'xs', 'sm'].includes(current) ? `\n.simulate_xs &, &.simulate_xs { ${content} }` : ''}
`;

export default drawerMixinBreakpoint;