import Link from 'next/link'

const LazyLink = ({ children, ...rest }) => {
    return (
        <Link prefetch={false} {...rest}>
            {children}
        </Link>
    )
}

export default LazyLink;
