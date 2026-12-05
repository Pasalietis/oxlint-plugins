// Prefer `if (list.length)` and `!list.length` over comparing `.length` to 0
// `0 < list.length` reads as `list.length > 0`
const FLIPPED = {
    '<': '>',
    '>': '<',
    '<=': '>=',
    '>=': '<=',
};
// Comparisons that mean "not empty" or "empty", by operator then number
const NOT_EMPTY = { '>': 0, '!==': 0, '!=': 0, '>=': 1 };
const EMPTY = { '===': 0, '==': 0, '<': 1, '<=': 0 };
const isLength = (node) => node.type === 'MemberExpression' &&
    !node.computed &&
    node.property.type === 'Identifier' &&
    node.property.name === 'length';
const isNumber = (node) => node.type === 'Literal' && typeof node.value === 'number';
// The value is only used as true / false, so a number works the same
const isBooleanContext = (node) => {
    const { parent } = node;
    if (!parent)
        return false;
    switch (parent.type) {
        case 'IfStatement':
        case 'WhileStatement':
        case 'DoWhileStatement':
        case 'ForStatement':
        case 'ConditionalExpression':
            return parent.test === node;
        case 'UnaryExpression':
            return parent.operator === '!';
        case 'LogicalExpression':
            return parent.operator !== '??' && isBooleanContext(parent);
        case 'CallExpression':
            return (parent.callee.type === 'Identifier' && parent.callee.name === 'Boolean');
        default:
            return false;
    }
};
// `.length` on the left, or undefined when it is not a length comparison
const readComparison = ({ left, operator, right }) => {
    if (isLength(left) && isNumber(right))
        return { length: left, operator, number: right.value };
    if (isNumber(left) && isLength(right))
        return {
            length: right,
            operator: FLIPPED[operator] || operator,
            number: left.value,
        };
    return undefined;
};
const truthyLength = {
    meta: {
        type: 'suggestion',
        fixable: 'code',
        messages: {
            notEmpty: 'Use `{{ length }}` instead of comparing it to a number.',
            empty: 'Use `!{{ length }}` instead of comparing it to a number.',
        },
    },
    create(context) {
        return {
            BinaryExpression(node) {
                const comparison = readComparison(node);
                if (!comparison)
                    return;
                const { operator, number } = comparison;
                const length = context.sourceCode.getText(comparison.length);
                if (EMPTY[operator] === number) {
                    context.report({
                        node,
                        messageId: 'empty',
                        data: { length },
                        fix: (fixer) => fixer.replaceText(node, `!${length}`),
                    });
                    return;
                }
                if (NOT_EMPTY[operator] === number && isBooleanContext(node)) {
                    context.report({
                        node,
                        messageId: 'notEmpty',
                        data: { length },
                        fix: (fixer) => fixer.replaceText(node, length),
                    });
                }
            },
        };
    },
};
export default truthyLength;
