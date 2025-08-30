import React, { useEffect } from 'react'

const usePageTitle = (title) => {
    useEffect(() => {
        const defaultTitle = 'Adhivasindo App'

        // Set title baru
        document.title = title ? `${title} | Adhivasindo App` : 'Adhivasindo App'

        return () => {
            document.title = defaultTitle
        }
    }, [title]);
}

export default usePageTitle
