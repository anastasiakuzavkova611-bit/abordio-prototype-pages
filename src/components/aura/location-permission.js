const iosLocationPermission = img => `
  <div class="permission-copy">
    <div class="app-icon">${img('5ba8b.svg')}</div>
    <h2 id="location-permission-title">Allow “Abordio” to use<br>your location?</h2>
    <p id="location-permission-description">Your location is used to find restaurants and available tables near you.</p>
  </div>
  <div class="location-map"><span>Amsterdam</span><i></i><em>Precise: On</em></div>
  <button data-action="allow-once" type="button">Allow Once</button>
  <button data-action="allow" type="button">Allow While Using App</button>
  <button data-action="deny" type="button">Don’t Allow</button>
`

// Foreground location dialog for Android 12 and newer.
const androidLocationPermission = `
  <span class="android-location-icon" aria-hidden="true"></span>
  <h2 id="location-permission-title">Allow <strong>Abordio</strong> to access this device’s location?</h2>
  <fieldset class="android-location-accuracy" aria-label="Location accuracy">
    <label>
      <input type="radio" name="location-accuracy" value="precise" checked>
      <span class="android-accuracy-map precise" aria-hidden="true"></span>
      <span>Precise</span>
    </label>
    <label>
      <input type="radio" name="location-accuracy" value="approximate">
      <span class="android-accuracy-map approximate" aria-hidden="true"></span>
      <span>Approximate</span>
    </label>
  </fieldset>
  <div class="android-location-actions">
    <button data-action="allow" type="button">While using the app</button>
    <button data-action="allow-once" type="button">Only this time</button>
    <button data-action="deny" type="button">Don’t allow</button>
  </div>
`

export function locationPermissionMarkup(platform, img) {
  return platform === 'android' ? androidLocationPermission : iosLocationPermission(img)
}
