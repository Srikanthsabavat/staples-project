export const ErrorPageDocs = `
The Error Page component is a component comprised of an error status either 404 or 500 and links to refresh or redirect from the page.
`

export const ErrorPageCode = `

return (
    <ErrorPage statusCode={404}  
    errorPageMessages={{
      mainText: 'Whoops!',
      subMainText: 'Something is broken.',
      errorMessage:
        ' We&apos;re unable to display the page you&apos;re looking for. Try',
      buttonAndLinkText: 'refreshing the page',
      continueText: 'or continue',
      exploringText: 'exploring the site',
    }}>
        {children}
    </ErrorPage>
  )
}
`
