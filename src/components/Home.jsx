import React from 'react'

export default function Home() {
  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '20px',
    margin: '15px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    border: '1px solid #e0e0e0',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    cursor: 'pointer',
    minHeight: '150px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  }

  const cardHoverStyle = {
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)'
  }

  const titleStyle = {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '10px',
    color: '#333',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  }

  const descriptionStyle = {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.5'
  }

  const containerStyle = {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  }

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginTop: '30px'
  }

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '30px',
    background: 'linear-gradient(to right, #e500ff, #5d00ff, #007eff, #00ccff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontSize: '2.5rem',
    fontWeight: '700'
  }

  const introStyle = {
    textAlign: 'center',
    fontSize: '16px',
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '40px',
    maxWidth: '800px',
    margin: '0 auto 40px'
  }

  const reactQueryFeatures = [
    {
      title: '🚀 Automatic Caching',
      description: 'React Query automatically caches your data and intelligently manages cache invalidation, background updates, and garbage collection.'
    },
    {
      title: '⚡ Background Refetching',
      description: 'Data is automatically refetched in the background when components remount or when the window refocuses, ensuring fresh data.'
    },
    {
      title: '🔄 Pagination & Infinite Scroll',
      description: 'Built-in support for paginated queries and infinite scrolling with minimal configuration and excellent performance.'
    },
    {
      title: '🎯 Optimistic Updates',
      description: 'Update the UI immediately while mutations are in progress, then roll back if the mutation fails for a smooth user experience.'
    },
    {
      title: '📊 DevTools',
      description: 'Comprehensive developer tools to inspect and debug your queries, mutations, and cache state during development.'
    },
    {
      title: '🔒 Type Safety',
      description: 'Full TypeScript support with excellent type inference for queries, mutations, and your entire data fetching layer.'
    },
    {
      title: '🛡 Error Handling',
      description: 'Robust error handling with retry mechanisms, error boundaries, and easy-to-use error states for your components.'
    },
    {
      title: '📱 Offline Support',
      description: 'Built-in support for offline-first applications with smart retry mechanisms when the connection is restored.'
    }
  ]

  const [hoveredCard, setHoveredCard] = React.useState(null)

  return (
    <div style={containerStyle}>
      <h3 style={headerStyle}>React Query Demo Application</h3>
      
      <div style={introStyle}>
        <p>
          This is a comprehensive demonstration application that showcases the power and flexibility of React Query (TanStack Query) 
          for data fetching and state management in React applications.
        </p>
        <p>
          Explore different data fetching patterns and see how React Query simplifies server state management with zero configuration.
        </p>
      </div>

      <div style={gridStyle}>
        {reactQueryFeatures.map((feature, index) => (
          <div
            key={index}
            style={{
              ...cardStyle,
              ...(hoveredCard === index ? cardHoverStyle : {})
            }}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div>
              <h4 style={titleStyle}>{feature.title}</h4>
              <p style={descriptionStyle}>{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '40px',
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        borderLeft: '4px solid #007eff'
      }}>
        <h4 style={{...titleStyle, marginBottom: '15px'}}>What You'll Learn:</h4>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '15px'
        }}>
          <div style={descriptionStyle}>• Basic data fetching with useQuery</div>
          <div style={descriptionStyle}>• Paginated queries</div>
          <div style={descriptionStyle}>• Infinite scrolling</div>
          <div style={descriptionStyle}>• Mutations with useMutation</div>
          <div style={descriptionStyle}>• Optimistic updates</div>
          <div style={descriptionStyle}>• Error handling</div>
          <div style={descriptionStyle}>• Loading states</div>
          <div style={descriptionStyle}>• Cache management</div>
        </div>
      </div>
    </div>
  )
}