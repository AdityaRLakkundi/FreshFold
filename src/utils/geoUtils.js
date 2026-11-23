/**
 * Geolocation & Reverse Geocoding Utility for Freshfold
 */

export const getCurrentCoordinates = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        });
      },
      (error) => {
        let msg = 'Unable to retrieve your location.';
        if (error.code === 1) {
          msg = 'Location access was blocked. Please click the lock/settings icon in your browser address bar and set Location to "Allow".';
        } else if (error.code === 2) {
          msg = 'Location position is currently unavailable.';
        } else if (error.code === 3) {
          msg = 'Location detection timed out. Please try again.';
        }
        reject(new Error(msg));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000
      }
    );
  });
};

export const detectLocationDetails = async () => {
  const coords = await getCurrentCoordinates();
  const { latitude, longitude, accuracy } = coords;

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
      {
        headers: {
          'Accept': 'application/json'
        }
      }
    );

    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};

      const street = [
        addr.road || addr.pedestrian || addr.suburb || '',
        addr.neighbourhood || addr.residential || ''
      ].filter(Boolean).join(', ');

      const city = addr.city || addr.town || addr.municipality || addr.state_district || 'Bangalore';
      const pincode = addr.postcode || '';
      const landmark = addr.amenity || addr.building || addr.suburb || addr.neighbourhood || 'Near GPS Point';

      return {
        latitude,
        longitude,
        accuracy,
        street: street || `Location at ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
        city,
        pincode,
        landmark,
        displayName: data.display_name || `${city}, ${pincode}`,
        fullAddress: data.display_name || `${street}, ${landmark}, ${city} - ${pincode}`
      };
    }
  } catch (err) {
    // If external reverse geocode is slow or offline, return coords gracefully
  }

  return {
    latitude,
    longitude,
    accuracy,
    street: `GPS: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
    city: 'Bangalore',
    pincode: '',
    landmark: `Detected Location (Accuracy: ±${Math.round(accuracy)}m)`,
    displayName: `Lat: ${latitude.toFixed(5)}, Lon: ${longitude.toFixed(5)}`,
    fullAddress: `Lat: ${latitude.toFixed(5)}, Lon: ${longitude.toFixed(5)} (±${Math.round(accuracy)}m)`
  };
};
