import React from 'react'

const toBlockedPropSet = (blockedProps = []) => new Set(blockedProps)

export const omitNativeElementProps = (children, blockedProps = []) => {
  const blockedPropSet = toBlockedPropSet(blockedProps)

  if (blockedPropSet.size === 0) {
    return children
  }

  const omitProps = (child) => {
    if (!React.isValidElement(child)) {
      return { node: child, changed: false }
    }

    let childrenChanged = false
    const nextChildren = child.props.children
      ? React.Children.map(child.props.children, (nestedChild) => {
          const result = omitProps(nestedChild)
          childrenChanged = childrenChanged || result.changed
          return result.node
        })
      : child.props.children

    if (typeof child.type !== 'string') {
      return {
        node: childrenChanged
          ? React.cloneElement(child, undefined, nextChildren)
          : child,
        changed: childrenChanged,
      }
    }

    const nextProps = {}
    let propsChanged = false

    Object.keys(child.props).forEach((propName) => {
      if (propName === 'children') {
        return
      }

      if (blockedPropSet.has(propName)) {
        propsChanged = true
        return
      }

      nextProps[propName] = child.props[propName]
    })

    return {
      node: propsChanged || childrenChanged
        ? React.createElement(
            child.type,
            {
              ...nextProps,
              key: child.key,
              ref: child.ref,
            },
            nextChildren
          )
        : child,
      changed: propsChanged || childrenChanged,
    }
  }

  let changed = false
  const sanitizedChildren = React.Children.map(children, (child) => {
    const result = omitProps(child)
    changed = changed || result.changed
    return result.node
  })

  if (!changed) {
    return children
  }

  return React.Children.count(children) === 1 && !Array.isArray(children)
    ? sanitizedChildren?.[0]
    : sanitizedChildren
}
