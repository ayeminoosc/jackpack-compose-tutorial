const chapter11 = {
    id: 11,
    title: "Theming & Design Systems",
    xp: 250,
    lessons: [
        {
            title: "Material 3 Theme",
            content: `
                <h3>MaterialTheme</h3>
                <p>MaterialTheme applies consistent styling across your app:</p>
                
                <pre><code>MaterialTheme(
    colorScheme = darkColorScheme(),
    typography = Typography(),
    shapes = Shapes()
) {
    // Your app content
    AppContent()
}</code></pre>
                
                <h3>Accessing Theme Values</h3>
                <pre><code>// Colors
Text(
    text = "Hello",
    color = MaterialTheme.colorScheme.primary
)

// Typography
Text(
    text = "Title",
    style = MaterialTheme.typography.headlineMedium
)

// Shapes
Card(shape = MaterialTheme.shapes.large) {
    // Content
}</code></pre>
                
                <h3>ColorScheme</h3>
                <pre><code>val LightColors = lightColorScheme(
    primary = Color(0xFF6750A4),
    onPrimary = Color.White,
    primaryContainer = Color(0xFFEADDFF),
    secondary = Color(0xFF625B71),
    tertiary = Color(0xFF7D5260),
    background = Color(0xFFFFFBFE),
    surface = Color(0xFFFFFBFE),
    error = Color(0xFFB3261E)
)

val DarkColors = darkColorScheme(
    primary = Color(0xFFD0BCFF),
    onPrimary = Color(0xFF381E72),
    primaryContainer = Color(0xFF4F378B),
    // ... more colors
)</code></pre>
            `
        },
        {
            title: "Typography System",
            content: `
                <h3>Typography Scale</h3>
                <p>Material 3 provides a typographic scale:</p>
                
                <pre><code>val Typography = Typography(
    displayLarge = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.Normal,
        fontSize = 57.sp,
        lineHeight = 64.sp,
        letterSpacing = (-0.25).sp
    ),
    displayMedium = TextStyle(
        fontSize = 45.sp
    ),
    displaySmall = TextStyle(
        fontSize = 36.sp
    ),
    headlineLarge = TextStyle(fontSize = 32.sp),
    headlineMedium = TextStyle(fontSize = 28.sp),
    headlineSmall = TextStyle(fontSize = 24.sp),
    titleLarge = TextStyle(fontSize = 22.sp),
    titleMedium = TextStyle(fontSize = 16.sp),
    titleSmall = TextStyle(fontSize = 14.sp),
    bodyLarge = TextStyle(fontSize = 16.sp),
    bodyMedium = TextStyle(fontSize = 14.sp),
    bodySmall = TextStyle(fontSize = 12.sp),
    labelLarge = TextStyle(fontSize = 14.sp),
    labelMedium = TextStyle(fontSize = 12.sp),
    labelSmall = TextStyle(fontSize = 11.sp)
)</code></pre>
                
                <h3>Custom Fonts</h3>
                <pre><code>// In res/font/
// my_font_regular.ttf
// my_font_bold.ttf

val MyFont = FontFamily(
    Font(R.font.my_font_regular, FontWeight.Normal),
    Font(R.font.my_font_bold, FontWeight.Bold)
)

val Typography = Typography(
    headlineMedium = TextStyle(
        fontFamily = MyFont,
        fontSize = 28.sp
    )
)</code></pre>
            `
        },
        {
            title: "Shape System",
            content: `
                <h3>Shape Categories</h3>
                <pre><code>val Shapes = Shapes(
    small = RoundedCornerShape(4.dp),
    medium = RoundedCornerShape(8.dp),
    large = RoundedCornerShape(16.dp),
    extraLarge = RoundedCornerShape(28.dp)
)</code></pre>
                
                <h3>Using Shapes</h3>
                <pre><code>// Button uses shape.small by default
Button(onClick = { }) { Text("Button") }

// Card uses shape.medium
Card { /* content */ }

// Dialog uses shape.large
AlertDialog(
    shape = MaterialTheme.shapes.large,
    // ...
) { }</code></pre>
                
                <h3>Custom Shapes</h3>
                <pre><code>// Circle shape
Box(
    modifier = Modifier
        .size(48.dp)
        .clip(CircleShape)
        .background(MaterialTheme.colorScheme.primary)
)

// Cut corner
Card(
    shape = CutCornerShape(16.dp)
) { }

// Different corner sizes
Box(
    modifier = Modifier.clip(
        RoundedCornerShape(
            topStart = 16.dp,
            topEnd = 16.dp,
            bottomStart = 0.dp,
            bottomEnd = 0.dp
        )
    )
)</code></pre>
            `
        },
        {
            title: "Dark Mode Support",
            content: `
                <h3>System Dark Mode</h3>
                <pre><code>@Composable
fun MyAppTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) {
        DarkColorScheme
    } else {
        LightColorScheme
    }
    
    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        shapes = Shapes,
        content = content
    )
}</code></pre>
                
                <h3>Dynamic Colors (Android 12+)</h3>
                <pre><code>@Composable
fun MyAppTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    dynamicColor: Boolean = true,
    content: @Composable () -> Unit
) {
    val colorScheme = when {
        dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
            val context = LocalContext.current
            if (darkTheme) dynamicDarkColorScheme(context)
            else dynamicLightColorScheme(context)
        }
        darkTheme -> DarkColorScheme
        else -> LightColorScheme
    }
    
    MaterialTheme(
        colorScheme = colorScheme,
        content = content
    )
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">🌙</span>
                    <div class="tip-content">
                        <strong>Dark Mode Tips:</strong>
                        <ul>
                            <li>Test all screens in both modes</li>
                            <li>Don't use hardcoded colors</li>
                            <li>Ensure contrast ratios are met</li>
                        </ul>
                    </div>
                </div>
            `
        },
        {
            title: "Custom Design System",
            content: `
                <h3>AppTheme Wrapper</h3>
                <pre><code>object AppTheme {
    val colors: AppColors
        @Composable
        get() = LocalAppColors.current
    
    val typography: AppTypography
        @Composable
        get() = LocalAppTypography.current
    
    val spacing: Spacing
        @Composable
        get() = LocalSpacing.current
}

@Composable
fun AppTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colors = if (darkTheme) darkColors() else lightColors()
    
    CompositionLocalProvider(
        LocalAppColors provides colors,
        LocalAppTypography provides typography,
        LocalSpacing provides Spacing()
    ) {
        MaterialTheme(
            colorScheme = colors.toMaterialColors(),
            content = content
        )
    }
}</code></pre>
                
                <h3>Custom Spacing</h3>
                <pre><code>data class Spacing(
    val none: Dp = 0.dp,
    val xxs: Dp = 2.dp,
    val xs: Dp = 4.dp,
    val sm: Dp = 8.dp,
    val md: Dp = 16.dp,
    val lg: Dp = 24.dp,
    val xl: Dp = 32.dp,
    val xxl: Dp = 48.dp
)

val LocalSpacing = staticCompositionLocalOf { Spacing() }

// Usage
Column(
    modifier = Modifier.padding(AppTheme.spacing.md)
) {
    Text("Hello", modifier = Modifier.padding(bottom = AppTheme.spacing.sm))
}</code></pre>
            `
        },
        {
            title: "Elevation and Tonal Elevation",
            content: `
                <h3>Surface Tones</h3>
                <p>In Material 3, elevation affects surface color through tonal elevation:</p>
                
                <pre><code>Surface(
    tonalElevation = 2.dp,  // Lighter surface
    shadowElevation = 4.dp  // Actual shadow
) {
    Text("Elevated content")
}</code></pre>
                
                <h3>Elevation Levels</h3>
                <pre><code>// Level 0 (no elevation)
Surface(tonalElevation = 0.dp) { }

// Level 1
Card(tonalElevation = 1.dp) { }

// Level 2
Card(tonalElevation = 2.dp) { }

// Level 3
Card(tonalElevation = 3.dp) { }</code></pre>
                
                <h3>Shadows vs Tonal</h3>
                <table class="comparison-table">
                    <tr><th>tonalElevation</th><th>shadowElevation</th></tr>
                    <tr><td>Changes surface color</td><td>Adds actual shadow</td></tr>
                    <tr><td>Works in dark mode</td><td>Needs light background</td></tr>
                    <tr><td>Performance friendly</td><td>More expensive</td></tr>
                </table>
                
                <div class="highlight-box">
                    <strong>Best Practice:</strong>
                    <p>Use tonalElevation for visual hierarchy, shadowElevation only when actual shadows are needed.</p>
                </div>
            `
        }
    ],
    quiz: [
        {
            question: "How do you access the primary color from MaterialTheme?",
            options: [
                "MaterialTheme.colors.primary",
                "MaterialTheme.colorScheme.primary",
                "Theme.primary",
                "ColorScheme.primary"
            ],
            correct: 1,
            explanation: "In Material 3, use MaterialTheme.colorScheme.primary to access the primary color."
        },
        {
            question: "What function detects if the system is in dark mode?",
            options: [
                "isDarkMode()",
                "isSystemInDarkTheme()",
                "systemDarkTheme()",
                "isNightMode()"
            ],
            correct: 1,
            explanation: "isSystemInDarkTheme() returns true when the system is in dark mode."
        },
        {
            question: "What is tonal elevation in Material 3?",
            options: [
                "Shadow effect",
                "Surface color change based on elevation level",
                "Z-axis position",
                "Animation duration"
            ],
            correct: 1,
            explanation: "Tonal elevation changes the surface color to create visual hierarchy without actual shadows."
        },
        {
            question: "How do you apply a custom font?",
            options: [
                "Use FontFamily with Font() in Typography",
                "Set fontFamily on each Text",
                "Use FontFamily in colors",
                "Custom fonts aren't supported"
            ],
            correct: 0,
            explanation: "Define FontFamily with Font() resources and apply in your Typography configuration."
        },
        {
            question: "What is dynamicColor in Material 3?",
            options: [
                "Animated colors",
                "Colors derived from user's wallpaper (Android 12+)",
                "Random colors",
                "Gradient colors"
            ],
            correct: 1,
            explanation: "Dynamic colors are extracted from the user's wallpaper on Android 12+ and used throughout the app."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Create a light color scheme:",
            code: `val LightColors = ______ColorScheme(
    primary = Color(0xFF6750A4),
    secondary = Color(0xFF625B71)
)`,
            blanks: ["light"],
            hints: ["This creates a light theme color scheme"]
        },
        {
            type: "fill-blank",
            question: "Apply typography style to text:",
            code: `Text(
    "Hello",
    style = MaterialTheme.______.headlineMedium
)`,
            blanks: ["typography"],
            hints: ["This property contains text styles"]
        }
    ],
    codeChallenge: {
        title: "Build a Custom Theme",
        description: "Create a complete custom theme with colors, typography, and dark mode support.",
        requirements: [
            "Create custom color schemes for light and dark",
            "Create Typography with custom styles",
            "Create Spacing system",
            "Build AppTheme composable with dark mode support",
            "Add CompositionLocalProvider for custom values"
        ],
        starterCode: `import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

// TODO: Create custom color schemes
// TODO: Create Typography
// TODO: Create Spacing data class
// TODO: Create AppTheme composable`,
        solution: `import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

// Color Schemes
private val LightColors = lightColorScheme(
    primary = Color(0xFF6750A4),
    onPrimary = Color.White,
    primaryContainer = Color(0xFFEADDFF),
    secondary = Color(0xFF625B71),
    secondaryContainer = Color(0xFFE8DEF8),
    tertiary = Color(0xFF7D5260),
    background = Color(0xFFFFFBFE),
    surface = Color(0xFFFFFBFE),
    error = Color(0xFFB3261E)
)

private val DarkColors = darkColorScheme(
    primary = Color(0xFFD0BCFF),
    onPrimary = Color(0xFF381E72),
    primaryContainer = Color(0xFF4F378B),
    secondary = Color(0xFFCCC2DC),
    secondaryContainer = Color(0xFF4A4458),
    tertiary = Color(0xFFEFB8C8),
    background = Color(0xFF1C1B1F),
    surface = Color(0xFF1C1B1F),
    error = Color(0xFFF2B8B5)
)

// Typography
val AppTypography = Typography(
    headlineLarge = Typography().headlineLarge.copy(
        fontFamily = Typography().headlineLarge.fontFamily
    ),
    titleLarge = Typography().titleLarge,
    bodyLarge = Typography().bodyLarge,
    bodyMedium = Typography().bodyMedium,
    labelLarge = Typography().labelLarge
)

// Spacing
data class Spacing(
    val none: Dp = 0.dp,
    val xs: Dp = 4.dp,
    val sm: Dp = 8.dp,
    val md: Dp = 16.dp,
    val lg: Dp = 24.dp,
    val xl: Dp = 32.dp
)

val LocalSpacing = staticCompositionLocalOf { Spacing() }

// App Theme
@Composable
fun AppTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) DarkColors else LightColors
    
    CompositionLocalProvider(
        LocalSpacing provides Spacing()
    ) {
        MaterialTheme(
            colorScheme = colorScheme,
            typography = AppTypography,
            content = content
        )
    }
}

// Usage
object AppTheme {
    val spacing: Spacing
        @Composable get() = LocalSpacing.current
}`
    },
    badge: {
        icon: "🎨",
        name: "Theme Designer",
        description: "Mastered theming and design systems"
    }
};