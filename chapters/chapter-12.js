const chapter12 = {
    id: 12,
    title: "Testing Compose Apps",
    xp: 300,
    lessons: [
        {
            title: "Compose Testing Basics",
            content: `
                <h3>Testing Philosophy</h3>
                <p>Compose makes testing easier because UI is a function of state. Test that UI reflects state correctly.</p>
                
                <h3>Setup</h3>
                <pre><code>dependencies {
    androidTestImplementation("androidx.compose.ui:ui-test-junit4:1.5.0")
    debugImplementation("androidx.compose.ui:ui-test-manifest:1.5.0")
}</code></pre>
                
                <h3>Basic Test</h3>
                <pre><code>@RunWith(AndroidJUnit4::class)
class GreetingTest {
    @get:Rule
    val composeTestRule = createComposeRule()
    
    @Test
    fun greeting_displaysName() {
        // Given
        composeTestRule.setContent {
            Greeting("Android")
        }
        
        // Then
        composeTestRule
            .onNodeWithText("Hello, Android!")
            .assertIsDisplayed()
    }
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">🧪</span>
                    <div class="tip-content">
                        <strong>Testing Pyramid:</strong>
                        <ul>
                            <li>Unit Tests (70%) - ViewModels, Repositories</li>
                            <li>Integration Tests (20%) - Component interactions</li>
                            <li>UI Tests (10%) - End-to-end flows</li>
                        </ul>
                    </div>
                </div>
            `
        },
        {
            title: "Finding Elements",
            content: `
                <h3>Selectors</h3>
                <pre><code>// By text
composeTestRule.onNodeWithText("Submit")
composeTestRule.onNodeWithText("Submit", substring = true)

// By content description
composeTestRule.onNodeWithContentDescription("Add button")

// By tag
composeTestRule.onNodeWithTag("submitButton")

// By test tag on composable
Button(
    modifier = Modifier.testTag("submitButton"),
    onClick = { }
) { Text("Submit") }</code></pre>
                
                <h3>Advanced Selectors</h3>
                <pre><code>// By hasText
composeTestRule.onNode(
    hasText("Welcome") and hasClickAction()
)

// By custom matcher
composeTestRule.onNode(
    hasText("Item") and hasAnyChild(hasText("Subtitle"))
)

// Finding all matches
composeTestRule.onAllNodesWithText("Item")
    .assertCountEquals(3)</code></pre>
                
                <h3>Semantics Properties</h3>
                <pre><code>// Add semantics
Text(
    text = "Score: 100",
    modifier = Modifier.semantics {
        contentDescription = "Current score"
        testTag = "scoreText"
    }
)</code></pre>
            `
        },
        {
            title: "Assertions and Actions",
            content: `
                <h3>Assertions</h3>
                <pre><code>// Display assertions
.onNodeWithText("Hello").assertIsDisplayed()
.onNodeWithText("Hello").assertDoesNotExist()
.onNodeWithText("Hello").assertExists()

// State assertions
.onNodeWithTag("checkbox").assertIsOn()
.onNodeWithTag("checkbox").assertIsOff()
.onNodeWithTag("button").assertIsEnabled()
.onNodeWithTag("button").assertIsNotEnabled()

// Text assertions
.onNodeWithText("Title").assertTextEquals("Title")
.onNodeWithText("Title").assertTextContains("Tit")</code></pre>
                
                <h3>Actions</h3>
                <pre><code>// Click
.onNodeWithTag("button").performClick()

// Text input
.onNodeWithTag("input").performTextInput("Hello")
.onNodeWithTag("input").performTextClearance()
.onNodeWithTag("input").performTextInput("Hello")

// Scroll
.onNodeWithTag("list").performScrollToIndex(5)
.onNodeWithText("Item 10").performScrollTo()

// Gestures
.onNodeWithTag("item").performTouchInput {
    swipeUp()
    swipeDown()
    longClick()
}</code></pre>
            `
        },
        {
            title: "Testing State Changes",
            content: `
                <h3>Testing State Updates</h3>
                <pre><code>@Test
fun counter_increments_whenButtonClicked() {
    composeTestRule.setContent {
        var count by remember { mutableStateOf(0) }
        Column {
            Text(text = "Count: $count", modifier = Modifier.testTag("count"))
            Button(
                onClick = { count++ },
                modifier = Modifier.testTag("increment")
            ) {
                Text("Add")
            }
        }
    }
    
    // Initial state
    composeTestRule.onNodeWithTag("count")
        .assertTextEquals("Count: 0")
    
    // Click increment
    composeTestRule.onNodeWithTag("increment")
        .performClick()
    
    // Verify updated state
    composeTestRule.onNodeWithTag("count")
        .assertTextEquals("Count: 1")
}</code></pre>
                
                <h3>Testing with ViewModel</h3>
                <pre><code>@Test
fun viewModel_updatesUI() {
    val viewModel = CounterViewModel()
    
    composeTestRule.setContent {
        val state by viewModel.state.collectAsState()
        CounterScreen(state = state, onEvent = viewModel::onEvent)
    }
    
    // Trigger event
    viewModel.onEvent(CounterEvent.Increment)
    
    // Wait for recomposition
    composeTestRule.waitForIdle()
    
    // Verify
    composeTestRule.onNodeWithText("Count: 1")
        .assertIsDisplayed()
}</code></pre>
            `
        },
        {
            title: "Testing Lists",
            content: `
                <h3>List Testing</h3>
                <pre><code>@Test
fun list_displaysAllItems() {
    val items = listOf("Item 1", "Item 2", "Item 3")
    
    composeTestRule.setContent {
        LazyColumn {
            items(items) { item ->
                Text(
                    text = item,
                    modifier = Modifier.testTag("item_$item")
                )
            }
        }
    }
    
    // Check each item
    items.forEach { item ->
        composeTestRule.onNodeWithText(item)
            .assertIsDisplayed()
    }
    
    // Count items
    composeTestRule.onAllNodes(hasTestTag("item"))
        .assertCountEquals(3)
}</code></pre>
                
                <h3>Testing Scroll</h3>
                <pre><code>@Test
fun list_canScrollToItem() {
    val items = (1..100).map { "Item $it" }
    
    composeTestRule.setContent {
        LazyColumn(
            modifier = Modifier.testTag("list")
        ) {
            items(items) { item ->
                Text(
                    text = item,
                    modifier = Modifier.testTag("item_$item")
                )
            }
        }
    }
    
    // Scroll to last item
    composeTestRule.onNodeWithTag("item_Item 100")
        .performScrollTo()
        .assertIsDisplayed()
}</code></pre>
            `
        },
        {
            title: "Screenshot Testing",
            content: `
                <h3>Paparazzi Setup</h3>
                <pre><code>// build.gradle
dependencies {
    testImplementation("app.cash.paparazzi:paparazzi:1.3.1")
}

class ButtonScreenshotTest {
    @get:Rule
    val paparazzi = Paparazzi()
    
    @Test
    fun button_lightTheme() {
        paparazzi.snapshot {
            AppTheme(darkTheme = false) {
                Button(onClick = {}) {
                    Text("Click Me")
                }
            }
        }
    }
    
    @Test
    fun button_darkTheme() {
        paparazzi.snapshot {
            AppTheme(darkTheme = true) {
                Button(onClick = {}) {
                    Text("Click Me")
                }
            }
        }
    }
}</code></pre>
                
                <h3>Roborazzi</h3>
                <pre><code>dependencies {
    androidTestImplementation("io.github.takahirom.roborazzi:roborazzi:1.6.0")
}

@RunWith(AndroidJUnit4::class)
class CardScreenshotTest {
    @get:Rule
    val composeTestRule = createComposeRule()
    
    @Test
    fun card_screenshot() = runTest {
        composeTestRule.setContent {
            Card {
                Text("Card Content")
            }
        }
        
        captureRoboImage("card.png")
    }
}</code></pre>
            `
        }
    ],
    quiz: [
        {
            question: "What rule is used for Compose UI testing?",
            options: [
                "ActivityTestRule",
                "createComposeRule()",
                "UiAutomationRule",
                "TestRule"
            ],
            correct: 1,
            explanation: "createComposeRule() provides the testing API for Compose UI."
        },
        {
            question: "How do you find a composable by its test tag?",
            options: [
                ".findTag(\"tag\")",
                ".onNodeWithTag(\"tag\")",
                ".getByTag(\"tag\")",
                ".withTag(\"tag\")"
            ],
            correct: 1,
            explanation: "onNodeWithTag() finds a composable that has the specified testTag modifier."
        },
        {
            question: "How do you simulate a button click in tests?",
            options: [
                ".click()",
                ".performClick()",
                ".doClick()",
                ".simulateClick()"
            ],
            correct: 1,
            explanation: "performClick() simulates a click action on the matched node."
        },
        {
            question: "What is the recommended ratio of unit to UI tests?",
            options: [
                "50% unit, 50% UI",
                "70% unit, 20% integration, 10% UI",
                "90% UI, 10% unit",
                "100% unit tests"
            ],
            correct: 1,
            explanation: "The testing pyramid recommends 70% unit, 20% integration, and 10% UI tests."
        },
        {
            question: "How do you wait for all animations to complete?",
            options: [
                "Thread.sleep()",
                "waitForIdle()",
                "wait()",
                "pause()"
            ],
            correct: 1,
            explanation: "waitForIdle() waits for all pending compositions and animations to complete."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Add a test tag to a composable:",
            code: `Button(
    onClick = { },
    modifier = Modifier.______("submitBtn")
) { Text("Submit") }`,
            blanks: ["testTag"],
            hints: ["This modifier adds a tag for testing"]
        },
        {
            type: "fill-blank",
            question: "Assert a node is displayed:",
            code: `composeTestRule
    .onNodeWithText("Hello")
    .______()
    .assertIsDisplayed()`,
            blanks: [],
            hints: ["This method should already be complete - assertIsDisplayed()"]
        }
    ],
    codeChallenge: {
        title: "Write Complete UI Tests",
        description: "Create comprehensive UI tests for a login form.",
        requirements: [
            "Test initial state shows empty fields",
            "Test typing in email field updates text",
            "Test error appears for invalid email",
            "Test password visibility toggle",
            "Test login button is disabled with empty fields"
        ],
        starterCode: `import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createComposeRule
import org.junit.Rule
import org.junit.Test

class LoginFormTest {
    @get:Rule
    val composeTestRule = createComposeRule()
    
    // TODO: Write tests for login form
}`,
        solution: `import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createComposeRule
import org.junit.Rule
import org.junit.Test

class LoginFormTest {
    @get:Rule
    val composeTestRule = createComposeRule()
    
    @Test
    fun initialState_showsEmptyFields() {
        composeTestRule.setContent {
            LoginForm()
        }
        
        composeTestRule.onNodeWithTag("emailInput")
            .assertTextEquals("")
        
        composeTestRule.onNodeWithTag("passwordInput")
            .assertTextEquals("")
        
        composeTestRule.onNodeWithTag("loginButton")
            .assertIsNotEnabled()
    }
    
    @Test
    fun typingEmail_updatesField() {
        composeTestRule.setContent {
            LoginForm()
        }
        
        composeTestRule.onNodeWithTag("emailInput")
            .performTextInput("test@example.com")
        
        composeTestRule.onNodeWithTag("emailInput")
            .assertTextEquals("test@example.com")
    }
    
    @Test
    fun invalidEmail_showsError() {
        composeTestRule.setContent {
            LoginForm()
        }
        
        composeTestRule.onNodeWithTag("emailInput")
            .performTextInput("invalid-email")
        
        composeTestRule.onNodeWithText("Invalid email format")
            .assertIsDisplayed()
    }
    
    @Test
    fun passwordToggle_showsAndHidesPassword() {
        composeTestRule.setContent {
            LoginForm()
        }
        
        composeTestRule.onNodeWithTag("passwordInput")
            .performTextInput("password123")
        
        // Initially hidden
        composeTestRule.onNodeWithTag("passwordInput")
            .assert(hasText("•••••••••••"))
        
        // Toggle visibility
        composeTestRule.onNodeWithContentDescription("Toggle visibility")
            .performClick()
        
        // Now visible
        composeTestRule.onNodeWithTag("passwordInput")
            .assertTextEquals("password123")
    }
    
    @Test
    fun filledFields_enablesButton() {
        composeTestRule.setContent {
            LoginForm()
        }
        
        composeTestRule.onNodeWithTag("emailInput")
            .performTextInput("test@example.com")
        
        composeTestRule.onNodeWithTag("passwordInput")
            .performTextInput("password123")
        
        composeTestRule.onNodeWithTag("loginButton")
            .assertIsEnabled()
    }
}`
    },
    badge: {
        icon: "🧪",
        name: "Test Expert",
        description: "Mastered Compose testing"
    }
};