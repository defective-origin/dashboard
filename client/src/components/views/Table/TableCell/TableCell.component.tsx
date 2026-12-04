import React from 'react'

// ---| core |---
import { cn, obj } from 'tools'

// ---| components |---
import Icon from 'components/views/Icon'
import Text from 'components/views/Text'

// ---| self |---
import css from './TableCell.module.scss'
import { TableColumn, TableRecord } from '../Table.types'



export type CellSort<T extends TableRecord> = (column: TableColumn<T>) => void
export type TableCellProps<T extends TableRecord> = {
  id?: string
  th?: boolean
  item?: T
  column: TableColumn<T>
  zIndex?: number
  className?: string
  onSort?: CellSort<T>
}

/**
 * Component description.
 * @example
 * <TableCell />
 */
export function TableCell<T extends TableRecord>(props: TableCellProps<T>) {
  const { id, th, item, column, zIndex, onSort, className, ...otherProps } = props
  const _className = cn(css.TableCell, { [css.fixed]: column.fixed, [css.th]: th }, className)
  const style: React.CSSProperties = {
    zIndex: zIndex,
    left: column.left,
    right: column.right,
    width: column.width,
    minWidth: column.minWidth,
    textAlign: th ? column.align : column.alignCell,
  }

  // TODO: sort place left or right size
  if (th) {
    const isRightActions = column.align !== 'left'
    const sorting = column.sort && <Icon className={cn(css.sort, column.order && css.active, column.order && css[column.order])} v='arrow_upward_alt' size='sm' />

    return (
      <th id={id} className={_className} style={style} {...otherProps}>
        <Text v='span' color='primary' size='xxs' onClick={() => column.sort && onSort?.(column)} bold>
          {!isRightActions && sorting}
          {column.name}
          {isRightActions && sorting}
        </Text>
      </th>
    )
  }

  const value = column.field && obj.get(item as T, column.field)

  return (
    <td id={id} className={_className} style={style} data-fixed={column.fixed} {...otherProps}>
      {item && column.render?.(item, column, value)}
    </td>
  )
}

TableCell.displayName = 'TableCell'

export default TableCell
