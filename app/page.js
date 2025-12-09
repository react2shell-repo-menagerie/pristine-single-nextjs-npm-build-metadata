export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application</h1>
      <h2>SemVer Build Metadata Test</h2>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d4edda', borderRadius: '4px' }}>
        <h3>Variant: PRISTINE</h3>
        
        <p>This variant uses standard version format without build metadata.</p>
        
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px' }}>
        <h3>SemVer Build Metadata:</h3>
        <p>According to <a href="https://semver.org/#spec-item-10">SemVer Spec Item 10</a>:</p>
        <blockquote style={{ borderLeft: '3px solid #ccc', paddingLeft: '1rem', margin: '1rem 0' }}>
          Build metadata MUST be ignored when determining version precedence.
          Thus 1.0.0+build equals 1.0.0.
        </blockquote>
        <p>Examples of build metadata:</p>
        <ul>
          <li><code>15.1.0+build.123</code></li>
          <li><code>15.1.0+sha.abc1234</code></li>
          <li><code>15.1.0+20240101</code></li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d1ecf1', borderRadius: '4px' }}>
        <h3>Scanner Challenge:</h3>
        <p>Scanners must:</p>
        <ol>
          <li>Parse version strings with build metadata</li>
          <li>Strip the +suffix when comparing versions</li>
          <li>Correctly identify 15.1.0+anything as vulnerable 15.1.0</li>
        </ol>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>npm test</code> - Check for vulnerabilities</li>
          <li><code>npm run fix</code> - Apply security patches</li>
        </ul>
      </div>
    </main>
  )
}
