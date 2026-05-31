import "./globals.css"

const Layout = ({
  children
} : {
  children: React.ReactNode
}) => {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}

export default Layout