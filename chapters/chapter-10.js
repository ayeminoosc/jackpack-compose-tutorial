const chapter10 = {
    id: 10,
    title: "Animations in Compose",
    xp: 300,
    lessons: [
        {
            title: "Basic Animations",
            content: `
                <h3>animate*AsState</h3>
                <p>Simplest way to animate a single value:</p>
                
                <pre><code>var isExpanded by remember { mutableStateOf(false) }

val size by animateDpAsState(
    targetValue = if (isExpanded) 200.dp else 100.dp,
    animationSpec = spring(
        dampingRatio = Spring.DampingRatioMediumBouncy,
        stiffness = Spring.StiffnessLow
    ),
    label = "size"
)

Box(
    modifier = Modifier
        .size(size)
        .background(Color.Blue)
        .clickable { isExpanded = !isExpanded }
)</code></pre>
                
                <h3>Available Animators</h3>
                <ul>
                    <li><code>animateDpAsState</code> - Dp values</li>
                    <li><code>animateIntAsState</code> - Int values</li>
                    <li><code>animateFloatAsState</code> - Float values</li>
                    <li><code>animateColorAsState</code> - Color values</li>
                    <li><code>animateContentSize</code> - Size changes</li>
                </ul>
                
                <h3>Color Animation</h3>
                <pre><code>var isDark by remember { mutableStateOf(false) }

val backgroundColor by animateColorAsState(
    targetValue = if (isDark) Color.Black else Color.White,
    animationSpec = tween(durationMillis = 500)
)</code></pre>
            `
        },
        {
            title: "AnimationSpecs",
            content: `
                <h3>Types of AnimationSpecs</h3>
                
                <h4>Spring (Physics-based)</h4>
                <pre><code>spring(
    dampingRatio = Spring.DampingRatioMediumBouncy,
    stiffness = Spring.StiffnessLow
)</code></pre>
                
                <h4>Tween (Duration-based)</h4>
                <pre><code>tween(
    durationMillis = 300,
    delayMillis = 100,
    easing = LinearOutSlowInEasing
)</code></pre>
                
                <h4>Keyframes (Precise control)</h4>
                <pre><code>keyframes {
    durationMillis = 1000
    0.dp at 0 with LinearEasing
    100.dp at 500 with FastOutSlowInEasing
    200.dp at 1000
}</code></pre>
                
                <h4>Repeatable</h4>
                <pre><code>repeatable(
    iterations = 3,
    animation = tween(500),
    repeatMode = RepeatMode.Reverse
)</code></pre>
                
                <h4>Infinite</h4>
                <pre><code>infiniteRepeatable(
    animation = tween(1000),
    repeatMode = RepeatMode.Restart
)</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>When to use:</strong>
                        <p>Spring for natural feel, Tween for precise timing, Keyframes for complex sequences.</p>
                    </div>
                </div>
            `
        },
        {
            title: "Enter/Exit Transitions",
            content: `
                <h3>AnimatedVisibility</h3>
                <pre><code>var isVisible by remember { mutableStateOf(true) }

AnimatedVisibility(
    visible = isVisible,
    enter = fadeIn() + slideInVertically(),
    exit = fadeOut() + slideOutVertically()
) {
    Text("Hello, Animation!")
}

// Toggle visibility
Button(onClick = { isVisible = !isVisible }) {
    Text("Toggle")
}</code></pre>
                
                <h3>Enter/Exit Options</h3>
                <pre><code>// Fade
fadeIn(animationSpec = tween(500))
fadeOut()

// Slide
slideInHorizontally { fullWidth -> -fullWidth }
slideOutHorizontally { fullWidth -> fullWidth }
slideInVertically()
slideOutVertically()

// Scale
scaleIn(initialScale = 0.3f)
scaleOut(targetScale = 0.3f)

// Expand
expandIn(expandFrom = Alignment.Center)
shrinkOut(shrinkTowards = Alignment.Center)

// Combine
enter = fadeIn() + slideInVertically() + scaleIn()
exit = fadeOut() + slideOutVertically() + scaleOut()</code></pre>
            `
        },
        {
            title: "Content Transitions",
            content: `
                <h3>animateContentSize</h3>
                <p>Automatically animate size changes:</p>
                
                <pre><code>Column(
    modifier = Modifier.animateContentSize(
        animationSpec = spring(
            dampingRatio = Spring.DampingRatioMediumBouncy
        )
    )
) {
    if (isExpanded) {
        Text("This is a long description that can be expanded or collapsed.")
    } else {
        Text("Click to expand...")
    }
}</code></pre>
                
                <h3>Crossfade</h3>
                <p>Transition between two layouts:</p>
                
                <pre><code>var currentState by remember { mutableStateOf(State.Loading) }

Crossfade(
    targetState = currentState,
    animationSpec = tween(500),
    label = "crossfade"
) { state ->
    when (state) {
        State.Loading -> LoadingScreen()
        State.Success -> SuccessScreen()
        State.Error -> ErrorScreen()
    }
}</code></pre>
                
                <h3>AnimatedContent</h3>
                <pre><code>AnimatedContent(
    targetState = count,
    transitionSpec = {
        if (targetState > initialState) {
            slideInVertically { height -> height } + fadeIn() with
            slideOutVertically { height -> -height } + fadeOut()
        } else {
            slideInVertically { height -> -height } + fadeIn() with
            slideOutVertically { height -> height } + fadeOut()
        }
    }
) { targetCount ->
    Text(text = "$targetCount")
}</code></pre>
            `
        },
        {
            title: "Gesture Animations",
            content: `
                <h3>animateTo and snapTo</h3>
                <pre><code>val scope = rememberCoroutineScope()
val animatedOffset = remember { Animatable(0f) }

Box(
    modifier = Modifier
        .offset { IntOffset(animatedOffset.value.roundToInt(), 0) }
        .draggable(
            orientation = Orientation.Horizontal,
            state = rememberDraggableState { delta ->
                scope.launch {
                    animatedOffset.snapTo(animatedOffset.value + delta)
                }
            },
            onDragStopped = { velocity ->
                scope.launch {
                    animatedOffset.animateTo(
                        targetValue = 0f,
                        initialVelocity = velocity
                    )
                }
            }
        )
)</code></pre>
                
                <h3>Swipe to Dismiss</h3>
                <pre><code>val dismissState = rememberDismissState()

if (dismissState.currentValue == DismissValue.DismissedToStart) {
    // Item dismissed, remove it
}

SwipeToDismiss(
    state = dismissState,
    background = {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(Color.Red)
                .padding(horizontal = 20.dp),
            contentAlignment = Alignment.CenterEnd
        ) {
            Icon(Icons.Default.Delete, "Delete", tint = Color.White)
        }
    },
    dismissContent = {
        Card {
            ListItem(text = { Text("Swipe me") })
        }
    }
)</code></pre>
            `
        },
        {
            title: "Infinite Animations",
            content: `
                <h3>InfiniteTransition</h3>
                <pre><code>val infiniteTransition = rememberInfiniteTransition(label = "infinite")

val scale by infiniteTransition.animateFloat(
    initialValue = 1f,
    targetValue = 1.2f,
    animationSpec = infiniteRepeatable(
        animation = tween(1000, easing = LinearEasing),
        repeatMode = RepeatMode.Reverse
    ),
    label = "scale"
)

val rotation by infiniteTransition.animateFloat(
    initialValue = 0f,
    targetValue = 360f,
    animationSpec = infiniteRepeatable(
        animation = tween(2000, easing = LinearEasing),
        repeatMode = RepeatMode.Restart
    ),
    label = "rotation"
)

Icon(
    Icons.Default.Favorite,
    contentDescription = null,
    modifier = Modifier
        .scale(scale)
        .rotate(rotation)
        .size(48.dp)
)</code></pre>
                
                <h3>Pulsing Effect</h3>
                <pre><code>val pulseMagnitude by rememberInfiniteTransition(label = "pulse")
    .animateFloat(
        initialValue = 1f,
        targetValue = 1.2f,
        animationSpec = infiniteRepeatable(
            animation = tween(500, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "magnitude"
    )

Button(
    onClick = { },
    modifier = Modifier.scale(pulseMagnitude)
) {
    Text("Pulsing Button")
}</code></pre>
            `
        }
    ],
    quiz: [
        {
            question: "Which function animates a Dp value?",
            options: ["animateDp()", "animateDpAsState()", "animatedDp()", "dpAnimation()"],
            correct: 1,
            explanation: "animateDpAsState() creates an animation for Dp values."
        },
        {
            question: "What animationSpec provides physics-based animation?",
            options: ["tween", "keyframes", "spring", "linear"],
            correct: 2,
            explanation: "spring() provides physics-based animation with dampingRatio and stiffness."
        },
        {
            question: "How do you animate visibility changes?",
            options: [
                "AnimationVisibility",
                "AnimatedVisibility",
                "VisibilityAnimation",
                "AnimateVisibility"
            ],
            correct: 1,
            explanation: "AnimatedVisibility composable animates content when it enters/exits."
        },
        {
            question: "What modifier automatically animates size changes?",
            options: [
                ".animatedSize()",
                ".animateContentSize()",
                ".sizeAnimation()",
                ".animateSize()"
            ],
            correct: 1,
            explanation: "animateContentSize() modifier automatically animates when content size changes."
        },
        {
            question: "How do you create an infinite repeating animation?",
            options: [
                "Use repeatForever spec",
                "Use infiniteRepeatable with rememberInfiniteTransition",
                "Use loop() function",
                "Use always() spec"
            ],
            correct: 1,
            explanation: "rememberInfiniteTransition() with infiniteRepeatable() creates infinite repeating animations."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Complete the spring animation:",
            code: `val size by animateDpAsState(
    targetValue = if (expanded) 200.dp else 100.dp,
    animationSpec = ______(dampingRatio = Spring.DampingRatioMediumBouncy)
)`,
            blanks: ["spring"],
            hints: ["This animationSpec provides physics-based motion"]
        },
        {
            type: "fill-blank",
            question: "Create an infinite transition:",
            code: `val transition = ______InfiniteTransition(label = "infinite")
val alpha by transition.animateFloat(
    initialValue = 0f,
    targetValue = 1f,
    animationSpec = infiniteRepeatable(tween(1000))
)`,
            blanks: ["remember"],
            hints: ["This function remembers the infinite transition"]
        }
    ],
    codeChallenge: {
        title: "Build Animated Card",
        description: "Create an expandable card with smooth animations.",
        requirements: [
            "Create an expandable card",
            "Animate size change with animateContentSize",
            "Add rotation animation to expand icon",
            "Use AnimatedVisibility for expand content",
            "Apply spring animationSpec"
        ],
        starterCode: `import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ExpandMore
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.unit.dp

@Composable
fun ExpandableCard(
    title: String,
    content: @Composable () -> Unit
) {
    // TODO: Implement expandable card with animations
}`,
        solution: `import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ExpandMore
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.unit.dp

@Composable
fun ExpandableCard(
    title: String,
    content: @Composable () -> Unit
) {
    var isExpanded by remember { mutableStateOf(false) }
    
    val rotation by animateFloatAsState(
        targetValue = if (isExpanded) 180f else 0f,
        animationSpec = spring(stiffness = Spring.StiffnessMedium),
        label = "rotation"
    )
    
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp)
            .animateContentSize(
                animationSpec = spring(
                    dampingRatio = Spring.DampingRatioMediumBouncy
                )
            ),
        onClick = { isExpanded = !isExpanded }
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleMedium
                )
                Icon(
                    Icons.Default.ExpandMore,
                    contentDescription = if (isExpanded) "Collapse" else "Expand",
                    modifier = Modifier.rotate(rotation)
                )
            }
            
            AnimatedVisibility(
                visible = isExpanded,
                enter = fadeIn() + expandVertically(),
                exit = fadeOut() + shrinkVertically()
            ) {
                Column(modifier = Modifier.padding(top = 16.dp)) {
                    content()
                }
            }
        }
    }
}`
    },
    badge: {
        icon: "✨",
        name: "Animator",
        description: "Mastered animations in Compose"
    }
};