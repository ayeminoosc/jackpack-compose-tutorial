const chapter13 = {
    id: 13,
    title: "Advanced Compose Patterns",
    xp: 350,
    lessons: [
        {
            title: "Custom Layouts",
            content: `
                <h3>Creating Custom Layouts</h3>
                <p>When standard layouts don't meet your needs, create custom layouts with MeasureResult.</p>
                
                <pre><code>@Composable
fun StaggeredGrid(
    modifier: Modifier = Modifier,
    rows: Int = 3,
    content: @Composable () -> Unit
) {
    Layout(
        content = content,
        modifier = modifier
    ) { measurables, constraints ->
        val rowHeights = IntArray(rows) { 0 }
        val placeables = measurables.map { measurable ->
            measurable.measure(constraints)
        }
        
        placeables.forEachIndexed { index, placeable ->
            val row = index % rows
            rowHeights[row] += placeable.height
        }
        
        val height = rowHeights.maxOrNull() ?: 0
        
        layout(constraints.maxWidth, height) {
            val rowX = IntArray(rows) { 0 }
            val rowY = IntArray(rows) { 0 }
            
            placeables.forEachIndexed { index, placeable ->
                val row = index % rows
                placeable.placeRelative(
                    x = rowX[row],
                    y = rowY[row]
                )
                rowX[row] += placeable.width
                rowY[row] = rowHeights.take(row).sum()
            }
        }
    }
}</code></pre>
                
                <h3>Using Custom Layout</h3>
                <pre><code>StaggeredGrid(rows = 2) {
    repeat(10) { index ->
        Card { Text("Item $index") }
    }
}</code></pre>
            `
        },
        {
            title: "Custom Modifiers",
            content: `
                <h3>Creating Custom Modifiers</h3>
                <pre><code>fun Modifier.shimmer(): Modifier = composed {
    var size by remember { mutableStateOf(IntSize.Zero) }
    val transition = rememberInfiniteTransition(label = "shimmer")
    
    val startOffsetX by transition.animateFloat(
        initialValue = -2 * size.width.toFloat(),
        targetValue = 2 * size.width.toFloat(),
        animationSpec = infiniteRepeatable(
            animation = tween(1000)
        ),
        label = "offsetX"
    )
    
    background(
        brush = Brush.linearGradient(
            colors = listOf(
                Color.LightGray.copy(alpha = 0.9f),
                Color.LightGray.copy(alpha = 0.2f),
                Color.LightGray.copy(alpha = 0.9f)
            ),
            start = Offset(startOffsetX, 0f),
            end = Offset(startOffsetX + size.width.toFloat(), size.height.toFloat())
        )
    )
    .onGloballyPositioned { size = it.size }
}

// Usage
Box(
    modifier = Modifier
        .size(200.dp)
        .shimmer()
)</code></pre>
                
                <h3>Modifier Chain Pattern</h3>
                <pre><code>fun Modifier.customBorder(
    color: Color,
    width: Dp = 1.dp,
    cornerRadius: Dp = 8.dp
): Modifier = this
    .border(
        width = width,
        color = color,
        shape = RoundedCornerShape(cornerRadius)
    )
    .padding(width)</code></pre>
            `
        },
        {
            title: "CompositionLocal Deep Dive",
            content: `
                <h3>What is CompositionLocal?</h3>
                <p>Pass data down the composition tree implicitly without declaring parameters.</p>
                
                <h3>Creating CompositionLocal</h3>
                <pre><code>// Static (never changes)
val LocalAppConfig = staticCompositionLocalOf {
    AppConfig()
}

// Dynamic (can change)
val LocalUser = compositionLocalOf {
    User()
}</code></pre>
                
                <h3>Providing Values</h3>
                <pre><code>CompositionLocalProvider(
    LocalUser provides User(name = "John")
) {
    // All children can access LocalUser.current
    ProfileScreen()
}

// Accessing
@Composable
fun ProfileScreen() {
    val user = LocalUser.current
    Text("Hello, \${user.name}")
}</code></pre>
                
                <h3>Best Practices</h3>
                <div class="highlight-box warning">
                    <strong>Don't overuse CompositionLocal!</strong>
                    <p>Use for truly ambient data (theme, context, configuration). For one-off data, pass as parameters.</p>
                </div>
                
                <h3>Common Use Cases</h3>
                <pre><code>// Theme values
LocalContentColor
LocalTextStyle
LocalIndication

// Platform values
LocalContext
LocalLifecycleOwner
LocalConfiguration

// Custom values
LocalNavController
LocalSnackbarHostState</code></pre>
            `
        },
        {
            title: "Gesture Handling",
            content: `
                <h3>PointerInput Modifier</h3>
                <pre><code>Box(
    modifier = Modifier.pointerInput(Unit) {
        detectTapGestures(
            onPress = { offset ->
                // Tap started
                tryAwaitRelease()
                // Tap ended
            },
            onDoubleTap = { offset ->
                // Double tap
            },
            onLongPress = { offset ->
                // Long press
            },
            onTap = { offset ->
                // Single tap
            }
        )
    }
)</code></pre>
                
                <h3>Drag Gesture</h3>
                <pre><code>var offsetX by remember { mutableStateOf(0f) }

Box(
    modifier = Modifier
        .offset { IntOffset(offsetX.roundToInt(), 0) }
        .pointerInput(Unit) {
            detectHorizontalDragGestures { change, dragAmount ->
                change.consume()
                offsetX += dragAmount
            }
        }
)</code></pre>
                
                <h3>Multi-Touch Gestures</h3>
                <pre><code>var scale by remember { mutableStateOf(1f) }
var rotation by remember { mutableStateOf(0f) }

Box(
    modifier = Modifier
        .graphicsLayer {
            scaleX = scale
            scaleY = scale
            rotationZ = rotation
        }
        .pointerInput(Unit) {
            detectTransformGestures { centroid, pan, zoom, rotationChange ->
                scale *= zoom
                rotation += rotationChange
            }
        }
)</code></pre>
            `
        },
        {
            title: "Canvas Drawing",
            content: `
                <h3>Canvas Composable</h3>
                <pre><code>Canvas(modifier = Modifier.size(200.dp)) {
    // Draw circle
    drawCircle(
        color = Color.Blue,
        radius = size.minDimension / 2,
        center = center
    )
    
    // Draw rectangle
    drawRect(
        color = Color.Red,
        topLeft = Offset(0f, 0f),
        size = Size(100f, 100f)
    )
    
    // Draw line
    drawLine(
        color = Color.Green,
        start = Offset(0f, 0f),
        end = Offset(size.width, size.height),
        strokeWidth = 4f
    )
    
    // Draw path
    drawPath(
        path = Path().apply {
            moveTo(0f, 0f)
            lineTo(size.width, 0f)
            lineTo(size.width / 2, size.height)
            close()
        },
        color = Color.Yellow
    )
}</code></pre>
                
                <h3>Custom Paint</h3>
                <pre><code>val paint = Paint().apply {
    color = Color.Blue
    strokeWidth = 10f
    style = PaintingStyle.Stroke
}

Canvas(modifier = Modifier.size(200.dp)) {
    drawContext.canvas.drawCircle(
        center = center,
        radius = 50f,
        paint = paint
    )
}</code></pre>
            `
        },
        {
            title: "Interop with Views",
            content: `
                <h3>AndroidView in Compose</h3>
                <pre><code>AndroidView(
    factory = { context ->
        WebView(context).apply {
            settings.javaScriptEnabled = true
            webViewClient = WebViewClient()
        }
    },
    update = { webView ->
        webView.loadUrl("https://example.com")
    }
)</code></pre>
                
                <h3>Compose in View</h3>
                <pre><code>&lt;androidx.compose.ui.platform.ComposeView
    android:id="@+id/composeView"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"/&gt;

// In Activity/Fragment
findViewById&lt;ComposeView&gt;(R.id.composeView).setContent {
    MaterialTheme {
        MyComposable()
    }
}</code></pre>
                
                <h3>Sharing State</h3>
                <pre><code>// Custom View with state
class CustomView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null
) : View(context, attrs) {
    var customText: String = ""
        set(value) {
            field = value
            invalidate()
        }
}

// In Compose
var text by remember { mutableStateOf("Hello") }

AndroidView(
    factory = { CustomView(it) },
    update = { view ->
        view.customText = text
    }
)</code></pre>
            `
        }
    ],
    quiz: [
        {
            question: "What function creates a custom layout?",
            options: ["CustomLayout()", "Layout()", "createLayout()", "measureLayout()"],
            correct: 1,
            explanation: "Layout() creates custom layouts with measure and placement logic."
        },
        {
            question: "When should you use staticCompositionLocalOf?",
            options: [
                "When value changes frequently",
                "When value never changes",
                "For all CompositionLocals",
                "Only for theme values"
            ],
            correct: 1,
            explanation: "Use staticCompositionLocalOf for values that never change to avoid unnecessary recomposition."
        },
        {
            question: "How do you handle multi-touch gestures?",
            options: [
                "detectMultiTouchGestures()",
                "detectTransformGestures()",
                "pointerInteropFilter()",
                "multiTouchInput()"
            ],
            correct: 1,
            explanation: "detectTransformGestures() handles pinch-zoom, rotation, and pan gestures."
        },
        {
            question: "What is AndroidView used for?",
            options: [
                "Creating Android views in Compose",
                "Creating Compose in Android views",
                "Both embedding directions",
                "Performance optimization"
            ],
            correct: 0,
            explanation: "AndroidView embeds traditional Android Views inside Compose."
        },
        {
            question: "How do you draw custom graphics?",
            options: [
                "DrawComposable()",
                "Canvas()",
                "Graphics()",
                "Paint()"
            ],
            correct: 1,
            explanation: "Canvas() composable provides a drawing surface for custom graphics."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Create a custom layout:",
            code: `______(
    content = content,
    modifier = modifier
) { measurables, constraints ->
    // Measure and place children
}`,
            blanks: ["Layout"],
            hints: ["This function creates custom layouts"]
        },
        {
            type: "fill-blank",
            question: "Create a static CompositionLocal:",
            code: `val LocalConfig = ______CompositionLocalOf {
    Config()
}`,
            blanks: ["static"],
            hints: ["This type of CompositionLocal is for values that don't change"]
        }
    ],
    codeChallenge: {
        title: "Create Custom Staggered Layout",
        description: "Create a custom staggered grid layout that arranges items in columns.",
        requirements: [
            "Create StaggeredColumnLayout composable",
            "Measure children with proper constraints",
            "Place children in staggered positions",
            "Support configurable number of columns",
            "Handle proper spacing"
        ],
        starterCode: `import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

@Composable
fun StaggeredColumnLayout(
    modifier: Modifier = Modifier,
    columns: Int = 2,
    spacing: Dp = 8.dp,
    content: @Composable () -> Unit
) {
    // TODO: Implement staggered column layout
}`,
        solution: `import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import kotlin.math.ceil

@Composable
fun StaggeredColumnLayout(
    modifier: Modifier = Modifier,
    columns: Int = 2,
    spacing: Dp = 8.dp,
    content: @Composable () -> Unit
) {
    Layout(
        content = content,
        modifier = modifier
    ) { measurables, constraints ->
        val spacingPx = spacing.roundToPx()
        val columnWidth = (constraints.maxWidth - spacingPx * (columns - 1)) / columns
        
        val placeables = measurables.map { measurable ->
            measurable.measure(
                constraints.copy(
                    maxWidth = columnWidth,
                    minWidth = columnWidth
                )
            )
        }
        
        val columnHeights = IntArray(columns) { 0 }
        
        placeables.forEachIndexed { index, placeable ->
            val column = index % columns
            columnHeights[column] += placeable.height + spacingPx
        }
        
        val totalHeight = columnHeights.maxOrNull() ?: 0
        
        layout(constraints.maxWidth, totalHeight) {
            val columnY = IntArray(columns) { 0 }
            
            placeables.forEachIndexed { index, placeable ->
                val column = index % columns
                val x = column * (columnWidth + spacingPx)
                val y = columnY[column]
                
                placeable.placeRelative(x, y)
                
                columnY[column] += placeable.height + spacingPx
            }
        }
    }
}`
    },
    badge: {
        icon: "🔧",
        name: "Advanced Developer",
        description: "Mastered advanced Compose patterns"
    }
};