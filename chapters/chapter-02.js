const chapter02 = {
    id: 2,
    title: "Layouts in Compose",
    xp: 150,
    lessons: [
        {
            title: "Column Layout",
            content: `
                <h3>Arranging Items Vertically</h3>
                <p>The <code>Column</code> composable arranges its children vertically, one below another.</p>
                
                <pre><code>Column {
    Text("First item")
    Text("Second item")
    Text("Third item")
}</code></pre>
                
                <h3>Column Parameters</h3>
                <ul>
                    <li><code>modifier</code> - Apply modifications to the layout</li>
                    <li><code>verticalArrangement</code> - How items are arranged vertically</li>
                    <li><code>horizontalAlignment</code> - How items are aligned horizontally</li>
                </ul>
                
                <div class="interactive-demo">
                    <h4>Vertical Arrangement Options</h4>
                    <pre><code>Column(
    verticalArrangement = Arrangement.SpaceEvenly,
    horizontalAlignment = Alignment.CenterHorizontally
) {
    Text("Top")
    Text("Middle")
    Text("Bottom")
}</code></pre>
                </div>
                
                <h3>Arrangement Types</h3>
                <ul>
                    <li><code>Arrangement.Top</code> - Items at the top</li>
                    <li><code>Arrangement.Center</code> - Items centered</li>
                    <li><code>Arrangement.Bottom</code> - Items at bottom</li>
                    <li><code>Arrangement.SpaceEvenly</code> - Equal space between and around</li>
                    <li><code>Arrangement.SpaceBetween</code> - Space between items only</li>
                    <li><code>Arrangement.SpaceAround</code> - Space around items</li>
                </ul>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>Remember:</strong>
                        <p>Column = Vertical layout, Row = Horizontal layout. Think of it like a phone screen - columns stack down, rows go across!</p>
                    </div>
                </div>
            `
        },
        {
            title: "Row Layout",
            content: `
                <h3>Arranging Items Horizontally</h3>
                <p>The <code>Row</code> composable arranges its children horizontally, side by side.</p>
                
                <pre><code>Row {
    Text("First")
    Text("Second")
    Text("Third")
}</code></pre>
                
                <h3>Row Parameters</h3>
                <ul>
                    <li><code>horizontalArrangement</code> - How items are arranged horizontally</li>
                    <li><code>verticalAlignment</code> - How items are aligned vertically</li>
                </ul>
                
                <table class="comparison-table">
                    <tr>
                        <th>Column</th>
                        <th>Row</th>
                    </tr>
                    <tr>
                        <td>Vertical arrangement</td>
                        <td>Horizontal arrangement</td>
                    </tr>
                    <tr>
                        <td>Horizontal alignment</td>
                        <td>Vertical alignment</td>
                    </tr>
                    <tr>
                        <td>Items stack down</td>
                        <td>Items go across</td>
                    </tr>
                </table>
                
                <h3>Alignment Options</h3>
                <pre><code>Row(
    verticalAlignment = Alignment.CenterVertically
) {
    Text("Left")
    Text("Center")
    Text("Right")
}</code></pre>
                
                <div class="highlight-box">
                    <strong>Pro Tip:</strong> Combine Row and Column to create complex layouts. Nest them to build grid-like structures!
                </div>
            `
        },
        {
            title: "Box Layout",
            content: `
                <h3>Stacking Elements</h3>
                <p>The <code>Box</code> composable stacks its children on top of each other. It's perfect for overlays, badges, or positioning elements at specific locations.</p>
                
                <pre><code>Box {
    Image(painter = painterResource(R.drawable.bg))
    Text("Overlay text", modifier = Modifier.align(Alignment.BottomEnd))
}</code></pre>
                
                <h3>Box Alignment</h3>
                <p>Each child can be positioned using the <code>align</code> modifier:</p>
                
                <ul>
                    <li><code>Alignment.TopStart</code></li>
                    <li><code>Alignment.TopCenter</code></li>
                    <li><code>Alignment.TopEnd</code></li>
                    <li><code>Alignment.Center</code></li>
                    <li><code>Alignment.BottomStart</code></li>
                    <li><code>Alignment.BottomEnd</code></li>
                </ul>
                
                <div class="interactive-demo">
                    <h4>Common Box Use Cases</h4>
                    <pre><code>// Badge on icon
Box {
    Icon(Icons.Default.Notifications, "Notifications")
    if (hasNotifications) {
        Box(
            modifier = Modifier
                .align(Alignment.TopEnd)
                .size(8.dp)
                .background(Color.Red, CircleShape)
        )
    }
}</code></pre>
                </div>
                
                <div class="tip-box">
                    <span class="tip-icon">🎯</span>
                    <div class="tip-content">
                        <strong>When to use Box:</strong>
                        <p>Use Box when you need elements to overlap or when you want precise control over element positioning.</p>
                    </div>
                </div>
            `
        },
        {
            title: "Modifiers Deep Dive",
            content: `
                <h3>The Power of Modifiers</h3>
                <p>Modifiers are the key to customizing composables in Compose. They allow you to change appearance, behavior, and layout properties.</p>
                
                <h3>Common Modifiers</h3>
                <pre><code>Text(
    "Hello",
    modifier = Modifier
        .padding(16.dp)
        .background(Color.Blue)
        .fillMaxWidth()
        .height(100.dp)
        .clickable { }
)</code></pre>
                
                <div class="highlight-box warning">
                    <strong>Important:</strong> Modifier order matters! The order in which you apply modifiers affects the result.
                </div>
                
                <h3>Modifier Order Example</h3>
                <pre><code>// Padding inside background (blue extends to edges)
Modifier.background(Color.Blue).padding(16.dp)

// Padding outside background (blue is smaller)
Modifier.padding(16.dp).background(Color.Blue)</code></pre>
                
                <h3>Essential Modifiers Cheat Sheet</h3>
                <table class="comparison-table">
                    <tr><th>Modifier</th><th>Purpose</th></tr>
                    <tr><td>.size(width, height)</td><td>Set dimensions</td></tr>
                    <tr><td>.padding()</td><td>Add spacing around</td></tr>
                    <tr><td>.offset(x, y)</td><td>Position offset</td></tr>
                    <tr><td>.border()</td><td>Add border</td></tr>
                    <tr><td>.clip()</td><td>Clip to shape</td></tr>
                    <tr><td>.alpha()</td><td>Transparency</td></tr>
                    <tr><td>.clickable()</td><td>Make clickable</td></tr>
                    <tr><td>.fillMaxWidth()</td><td>Fill parent width</td></tr>
                    <tr><td>.fillMaxSize()</td><td>Fill all space</td></tr>
                </table>
            `
        },
        {
            title: "Spacer and Sizing",
            content: `
                <h3>Adding Space</h3>
                <p>Use <code>Spacer</code> to add empty space between elements.</p>
                
                <pre><code>Column {
    Text("First")
    Spacer(modifier = Modifier.height(16.dp))
    Text("Second")
}</code></pre>
                
                <h3>Sizing Modifiers</h3>
                <ul>
                    <li><code>.size(50.dp)</code> - Fixed width and height</li>
                    <li><code>.size(width = 100.dp, height = 50.dp)</code> - Different dimensions</li>
                    <li><code>.fillMaxWidth()</code> - Fill parent width</li>
                    <li><code>.fillMaxHeight()</code> - Fill parent height</li>
                    <li><code>.fillMaxSize()</code> - Fill all available space</li>
                    <li><code>.widthIn(min, max)</code> - Constrain width</li>
                    <li><code>.heightIn(min, max)</code> - Constrain height</li>
                </ul>
                
                <h3>Weight in Row/Column</h3>
                <p>Use <code>weight</code> to distribute space proportionally:</p>
                
                <pre><code>Row {
    Box(modifier = Modifier.weight(1f).height(50.dp).background(Color.Red))
    Box(modifier = Modifier.weight(2f).height(50.dp).background(Color.Blue))
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>Weight Tip:</strong>
                        <p>The second box will be twice as wide as the first because it has weight 2f vs 1f.</p>
                    </div>
                </div>
            `
        },
        {
            title: "ConstraintLayout and Custom Layouts",
            content: `
                <h3>ConstraintLayout</h3>
                <p>For complex layouts, <code>ConstraintLayout</code> provides a flexible way to position elements relative to each other.</p>
                
                <pre><code>ConstraintLayout(modifier = Modifier.fillMaxSize()) {
    val (button, text) = createRefs()
    
    Button(
        onClick = { },
        modifier = Modifier.constrainAs(button) {
            top.linkTo(parent.top, margin = 16.dp)
            start.linkTo(parent.start)
            end.linkTo(parent.end)
        }
    ) {
        Text("Button")
    }
    
    Text(
        "Text below button",
        modifier = Modifier.constrainAs(text) {
            top.linkTo(button.bottom, margin = 16.dp)
            start.linkTo(parent.start)
            end.linkTo(parent.end)
        }
    )
}</code></pre>
                
                <div class="highlight-box">
                    <strong>When to use ConstraintLayout:</strong>
                    <ul>
                        <li>Complex layouts with many relative positions</li>
                        <li>When deep nesting of Rows/Columns becomes hard to read</li>
                        <li>Positioning elements relative to multiple other elements</li>
                    </ul>
                </div>
                
                <h3>Guidelines and Barriers</h3>
                <pre><code>ConstraintLayout {
    val guideline = createGuidelineFromStart(0.5f)
    val barrier = createEndBarrier(button1, button2)
}</code></pre>
            `
        }
    ],
    quiz: [
        {
            question: "Which layout would you use to arrange items vertically?",
            options: ["Row", "Column", "Box", "Stack"],
            correct: 1,
            explanation: "Column arranges its children vertically, one below another."
        },
        {
            question: "What happens if you apply padding after background?",
            options: [
                "Padding is ignored",
                "Background is drawn outside the padding",
                "Padding is inside the background color",
                "It throws an error"
            ],
            correct: 2,
            explanation: "When padding comes after background, the background color is drawn first, then padding is added inside."
        },
        {
            question: "Which composable would you use to stack elements on top of each other?",
            options: ["Column", "Row", "Box", "Layer"],
            correct: 2,
            explanation: "Box stacks its children on top of each other, making it perfect for overlays."
        },
        {
            question: "What does Modifier.weight() do in a Row?",
            options: [
                "Makes the element bold",
                "Distributes available space proportionally",
                "Adds a shadow",
                "Sets the font weight"
            ],
            correct: 1,
            explanation: "weight() distributes available space proportionally among children based on their weight values."
        },
        {
            question: "How do you add empty space between elements in a Column?",
            options: [
                "Add an empty Text composable",
                "Use Spacer with height modifier",
                "Set margin on each element",
                "Use SpaceBetween arrangement"
            ],
            correct: 1,
            explanation: "Spacer with a height/width modifier is the standard way to add empty space between elements."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Complete the Column with centered alignment:",
            code: `Column(
    horizontalAlignment = ______.CenterHorizontally
) {
    Text("Centered")
}`,
            blanks: ["Alignment"],
            hints: ["This enum provides alignment options"]
        },
        {
            type: "fill-blank",
            question: "Add padding to the modifier chain:",
            code: `Text(
    "Hello",
    modifier = Modifier
        .______(16.dp)
        .background(Color.Blue)
)`,
            blanks: ["padding"],
            hints: ["This modifier adds space around an element"]
        }
    ],
    codeChallenge: {
        title: "Build a Profile Card",
        description: "Create a profile card layout using Column, Row, and Box.",
        requirements: [
            "Use Column as the main container",
            "Add a profile picture placeholder (Box with background)",
            "Display name using Text",
            "Add a Row with two Text elements for stats",
            "Apply proper padding and spacing",
            "Center all elements horizontally"
        ],
        starterCode: `import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

@Composable
fun ProfileCard() {
    // TODO: Create a profile card with:
    // - Profile picture placeholder (Box with size 80.dp and gray background)
    // - Name text
    // - Row with two stat items
    // Use Column as main container with padding
}`,
        solution: `import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

@Composable
fun ProfileCard() {
    Column(
        modifier = Modifier.padding(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Box(
            modifier = Modifier
                .size(80.dp)
                .background(Color.Gray)
        )
        Spacer(modifier = Modifier.height(8.dp))
        Text("John Doe", style = MaterialTheme.typography.headlineSmall)
        Spacer(modifier = Modifier.height(8.dp))
        Row(
            horizontalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Text("Posts: 42")
            Text("Followers: 100")
        }
    }
}`
    },
    badge: {
        icon: "🏗️",
        name: "Layout Master",
        description: "Mastered Compose layouts"
    }
};