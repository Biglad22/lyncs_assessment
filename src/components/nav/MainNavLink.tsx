import React from 'react'
import { NavLink, type NavLinkProps  } from 'react-router'

type MainNavLinkProps = NavLinkProps

const MainNavLink: React.FC<MainNavLinkProps> = ({
    children,
    className = '',
    ...props
}) => {
    return (
        <NavLink
            {...props}
            className={({ isActive }) => (`${className} p-2 rounded-sm  ${isActive? 'bg-secondary/10 text-secondary' : 'transition-colors duration-300 bg-transparent hover:bg-muted text-muted-foreground'}`)}
        >
            {children}
        </NavLink>
    )
}

export default MainNavLink