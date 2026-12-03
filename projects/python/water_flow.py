"""
Water Flow Calculator for Town Water System Design
Enhanced with constants for gravity, density, and viscosity
Added kPa to PSI conversion feature
"""

# Constants for enhanced readability and maintainability
EARTH_ACCELERATION_OF_GRAVITY = 9.8066500  # m/s²
WATER_DENSITY = 998.2000000  # kg/m³
WATER_DYNAMIC_VISCOSITY = 0.0010016  # Pa·s

def water_column_height(tower_height, tank_height):
    """
    Calculate the total height of the water column.
    
    Args:
        tower_height (float): Height of the water tower in meters
        tank_height (float): Height of the tank walls in meters
        
    Returns:
        float: Total height of water column in meters
    """
    return tower_height + (3 * tank_height) / 4

def pressure_gain_from_water_height(height):
    """
    Calculate pressure gain from water height.
    
    Args:
        height (float): Height of water column in meters
        
    Returns:
        float: Pressure in kilopascals (kPa)
    """
    if height == 0:
        return 0.0
    
    # P = (ρ * g * h) / 1000
    pressure = (WATER_DENSITY * EARTH_ACCELERATION_OF_GRAVITY * height) / 1000
    return pressure

def pressure_loss_from_pipe(pipe_diameter, pipe_length, friction_factor, fluid_velocity):
    """
    Calculate pressure loss from pipe friction.
    
    Args:
        pipe_diameter (float): Diameter of pipe in meters
        pipe_length (float): Length of pipe in meters
        friction_factor (float): Friction factor of pipe
        fluid_velocity (float): Velocity of fluid in meters/second
        
    Returns:
        float: Pressure loss in kilopascals (kPa)
    """
    if pipe_diameter == 0 or fluid_velocity == 0 or pipe_length == 0 or friction_factor == 0:
        return 0.0
    
    # P = (-f * L * ρ * v²) / (2000 * d)
    pressure_loss = (-friction_factor * pipe_length * WATER_DENSITY * fluid_velocity**2) / (2000 * pipe_diameter)
    return pressure_loss

def pressure_loss_from_fittings(fluid_velocity, quantity_fittings):
    """
    Calculate pressure loss from pipe fittings.
    
    Args:
        fluid_velocity (float): Velocity of fluid in meters/second
        quantity_fittings (int): Number of fittings
        
    Returns:
        float: Pressure loss in kilopascals (kPa)
    """
    if fluid_velocity == 0 or quantity_fittings == 0:
        return 0.0
    
    # P = (-0.04 * ρ * v² * n) / 2000
    pressure_loss = (-0.04 * WATER_DENSITY * fluid_velocity**2 * quantity_fittings) / 2000
    return pressure_loss

def reynolds_number(hydraulic_diameter, fluid_velocity):
    """
    Calculate Reynolds number for fluid flow.
    
    Args:
        hydraulic_diameter (float): Diameter of pipe in meters
        fluid_velocity (float): Velocity of fluid in meters/second
        
    Returns:
        float: Reynolds number (dimensionless)
    """
    if fluid_velocity == 0:
        return 0
    
    # R = (ρ * d * v) / μ
    reynolds = (WATER_DENSITY * hydraulic_diameter * fluid_velocity) / WATER_DYNAMIC_VISCOSITY
    return reynolds

def pressure_loss_from_pipe_reduction(larger_diameter, fluid_velocity, reynolds_number, smaller_diameter):
    """
    Calculate pressure loss from pipe reduction.
    
    Args:
        larger_diameter (float): Diameter of larger pipe in meters
        fluid_velocity (float): Velocity of fluid in meters/second
        reynolds_number (float): Reynolds number
        smaller_diameter (float): Diameter of smaller pipe in meters
        
    Returns:
        float: Pressure loss in kilopascals (kPa)
    """
    if fluid_velocity == 0:
        return 0.0
    
    # k = (0.1 + 50 / R) * ((D/d)^4 - 1)
    diameter_ratio = larger_diameter / smaller_diameter
    k = (0.1 + 50 / reynolds_number) * (diameter_ratio**4 - 1)
    
    # P = (-k * ρ * v²) / 2000
    pressure_loss = (-k * WATER_DENSITY * fluid_velocity**2) / 2000
    return pressure_loss

def kpa_to_psi(kpa_pressure):
    """
    Convert pressure from kilopascals to pounds per square inch.
    
    Args:
        kpa_pressure (float): Pressure in kilopascals
        
    Returns:
        float: Pressure in pounds per square inch
    """
    # 1 kPa = 0.14503773773375 psi
    psi_pressure = kpa_pressure * 0.14503773773375
    return psi_pressure

def main():
    """
    Main function to calculate water pressure at a house.
    """
    tower_height = float(input("Height of water tower (meters): "))
    tank_height = float(input("Height of water tank walls (meters): "))
    length1 = float(input("Length of supply pipe from tank to lot (meters): "))
    quantity_angles = int(input("Number of 90° angles in supply pipe: "))
    length2 = float(input("Length of pipe from supply to house (meters): "))
    
    # Constants for the system
    water_height = water_column_height(tower_height, tank_height)
    pressure = pressure_gain_from_water_height(water_height)
    
    diameter = 0.048692  # pipe diameter in meters
    friction = 0.013     # friction factor
    velocity = 1.75      # fluid velocity in meters/second
    
    # Calculate pressure losses
    pressure += pressure_loss_from_pipe(diameter, length1, friction, velocity)
    pressure += pressure_loss_from_fittings(velocity, quantity_angles)
    pressure += pressure_loss_from_pipe(diameter, length2, friction, velocity)
    
    # Convert to PSI for enhanced output
    pressure_psi = kpa_to_psi(pressure)
    
    print(f"Pressure at house: {pressure:.1f} kilopascals")
    print(f"Pressure at house: {pressure_psi:.1f} psi")

if __name__ == "__main__":
    main()
