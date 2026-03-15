const chapter05 = {
    id: 5,
    title: "Lists and Lazy Layouts",
    xp: 250,
    lessons: [
        {
            title: "LazyColumn Basics",
            content: `
                <h3>Efficient Lists</h3>
                <p><code>LazyColumn</code> renders only visible items, making it efficient for large lists.</p>
                
                <pre><code>LazyColumn {
    items(100) { index ->
        Text("Item $index")
    }
}</code></pre>
                
                <h3>items() with List</h3>
                <pre><code>val items = listOf("Apple", "Banana", "Orange", "Mango")

LazyColumn {
    items(items) { item ->
        Text(item)
    }
}</code></pre>
                
                <h3>items() with Key</h3>
                <p>Keys help Compose track items during changes:</p>
                
                <pre><code>data class User(val id: Int, val name: String)

LazyColumn {
    items(users, key = { it.id }) { user ->
        Text(user.name)
    }
}</code></pre>
                
                <div class="highlight-box">
                    <strong>Why use keys?</strong>
                    <p>Keys improve performance when items are added, removed, or reordered. They help Compose maintain state and animations correctly.</p>
                </div>
            `
        },
        {
            title: "LazyRow and Grid",
            content: `
                <h3>LazyRow</h3>
                <p>Horizontal scrolling list:</p>
                
                <pre><code>LazyRow(
    horizontalArrangement = Arrangement.spacedBy(8.dp)
) {
    items(categories) { category ->
        CategoryChip(category)
    }
}</code></pre>
                
                <h3>LazyVerticalGrid</h3>
                <p>Grid layout with fixed columns or adaptive sizing:</p>
                
                <pre><code>// Fixed columns
LazyVerticalGrid(
    columns = GridCells.Fixed(2),
    contentPadding = PaddingValues(16.dp),
    verticalArrangement = Arrangement.spacedBy(8.dp),
    horizontalArrangement = Arrangement.spacedBy(8.dp)
) {
    items(products) { product ->
        ProductCard(product)
    }
}

// Adaptive sizing
LazyVerticalGrid(
    columns = GridCells.Adaptive(minSize = 120.dp)
) {
    items(items) { item ->
        ItemCard(item)
    }
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>GridCells.Adaptive vs Fixed:</strong>
                        <p>Adaptive creates as many columns as fit the screen, Fixed creates exactly N columns regardless of screen size.</p>
                    </div>
                </div>
            `
        },
        {
            title: "List Item Animations",
            content: `
                <h3>Animated Items</h3>
                <p>Use <code>animateItemPlacement()</code> for smooth item animations:</p>
                
                <pre><code>LazyColumn {
    items(
        items = items,
        key = { it.id }
    ) { item ->
        Row(
            modifier = Modifier.animateItemPlacement()
        ) {
            Text(item.name)
        }
    }
}</code></pre>
                
                <h3>Custom Animations</h3>
                <pre><code>LazyColumn {
    items(items, key = { it.id }) { item ->
        Row(
            modifier = Modifier.animateItemPlacement(
                fadeInSpec = tween(durationMillis = 250),
                placementSpec = spring(stiffness = Spring.StiffnessLow)
            )
        ) {
            Text(item.name)
        }
    }
}</code></pre>
                
                <div class="highlight-box warning">
                    <strong>Important:</strong> Item animations require unique keys to work correctly!
                </div>
            `
        },
        {
            title: "Headers and Footers",
            content: `
                <h3>List Headers</h3>
                <pre><code>LazyColumn {
    // Sticky header
    stickyHeader {
        Text(
            "Section Header",
            style = MaterialTheme.typography.titleMedium,
            modifier = Modifier
                .fillMaxWidth()
                .background(MaterialTheme.colorScheme.surface)
                .padding(16.dp)
        )
    }
    
    items(items) { item ->
        ItemRow(item)
    }
}</code></pre>
                
                <h3>Multiple Sections</h3>
                <pre><code>LazyColumn {
    contacts.groupBy { it.firstName[0] }.forEach { (letter, contacts) ->
        stickyHeader {
            Text(letter.toString())
        }
        
        items(contacts) { contact ->
            ContactItem(contact)
        }
    }
}</code></pre>
                
                <h3>Header and Footer</h3>
                <pre><code>LazyColumn {
    item {
        Header()
    }
    
    items(dataItems) { item ->
        ItemRow(item)
    }
    
    item {
        Footer()
    }
}</code></pre>
            `
        },
        {
            title: "Pull to Refresh",
            content: `
                <h3>Basic Pull to Refresh</h3>
                <pre><code>var isRefreshing by remember { mutableStateOf(false) }

Box(modifier = Modifier.fillMaxSize()) {
    val state = rememberPullRefreshState(
        refreshing = isRefreshing,
        onRefresh = {
            isRefreshing = true
            // Load new data
            scope.launch {
                delay(2000)
                isRefreshing = false
            }
        }
    )
    
    LazyColumn(
        modifier = Modifier.pullRefresh(state)
    ) {
        items(items) { item ->
            ItemRow(item)
        }
    }
    
    PullRefreshIndicator(
        refreshing = isRefreshing,
        state = state,
        modifier = Modifier.align(Alignment.TopCenter)
    )
}</code></pre>
                
                <h3>With ViewModel</h3>
                <pre><code>@Composable
fun ProductList(viewModel: ProductViewModel) {
    val uiState by viewModel.uiState.collectAsState()
    
    Box(modifier = Modifier.fillMaxSize()) {
        val state = rememberPullRefreshState(
            refreshing = uiState.isRefreshing,
            onRefresh = { viewModel.refresh() }
        )
        
        LazyColumn(modifier = Modifier.pullRefresh(state)) {
            items(uiState.products) { product ->
                ProductCard(product)
            }
        }
        
        PullRefreshIndicator(
            refreshing = uiState.isRefreshing,
            state = state,
            modifier = Modifier.align(Alignment.TopCenter)
        )
    }
}</code></pre>
            `
        },
        {
            title: "Performance Optimization",
            content: `
                <h3>Avoid Recomposition</h3>
                <p>Make list items stable to prevent unnecessary recomposition:</p>
                
                <pre><code>// Stable data class
@Immutable
data class User(
    val id: Int,
    val name: String,
    val avatar: String
)

// Stable composable
@Composable
fun UserItem(user: User) {
    Row {
        AsyncImage(model = user.avatar, contentDescription = null)
        Text(user.name)
    }
}</code></pre>
                
                <h3>ContentType for Efficiency</h3>
                <pre><code>LazyColumn {
    items(
        items = list,
        key = { it.id },
        contentType = { "user" }
    ) { user ->
        UserItem(user)
    }
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">⚡</span>
                    <div class="tip-content">
                        <strong>Performance Tips:</strong>
                        <ul>
                            <li>Use stable data classes</li>
                            <li>Always provide keys for dynamic lists</li>
                            <li>Keep item composables simple</li>
                            <li>Avoid heavy computations in items</li>
                        </ul>
                    </div>
                </div>
                
                <h3>Derivation for Expensive Items</h3>
                <pre><code>LazyColumn {
    items(items, key = { it.id }) { item ->
        val derivedValue = remember(item.id) {
            // Only recomputes when item.id changes
            expensiveComputation(item)
        }
        ItemContent(item, derivedValue)
    }
}</code></pre>
            `
        }
    ],
    quiz: [
        {
            question: "Why is LazyColumn better than Column for large lists?",
            options: [
                "It looks better",
                "It only renders visible items",
                "It's faster to write",
                "It has built-in styling"
            ],
            correct: 1,
            explanation: "LazyColumn only renders items currently visible on screen, making it memory-efficient for large lists."
        },
        {
            question: "What is the purpose of providing a key to items()?",
            options: [
                "To sort items",
                "To help Compose track items during changes",
                "To encrypt items",
                "To style items"
            ],
            correct: 1,
            explanation: "Keys help Compose identify items uniquely, enabling proper animations and state preservation when items change."
        },
        {
            question: "How do you create a grid with 3 columns?",
            options: [
                "LazyColumn(columns = 3)",
                "LazyVerticalGrid(columns = GridCells.Fixed(3))",
                "LazyGrid(columns = 3)",
                "LazyRow(columns = 3)"
            ],
            correct: 1,
            explanation: "Use LazyVerticalGrid with GridCells.Fixed(3) to create a grid with exactly 3 columns."
        },
        {
            question: "What modifier makes a header stay visible while scrolling?",
            options: [
                "stickyHeader {}",
                "pinnedHeader {}",
                "fixedHeader {}",
                "lockedHeader {}"
            ],
            correct: 0,
            explanation: "Use stickyHeader {} inside LazyColumn to create a header that stays pinned at the top."
        },
        {
            question: "How do you add spacing between items in a LazyColumn?",
            options: [
                "Add Spacer between each item",
                "Use verticalArrangement = Arrangement.spacedBy()",
                "Set itemSpacing parameter",
                "Use itemPadding parameter"
            ],
            correct: 1,
            explanation: "Use verticalArrangement = Arrangement.spacedBy(8.dp) to add consistent spacing between items."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Complete the LazyColumn with items:",
            code: `LazyColumn {
    ______(items) { item ->
        Text(item.name)
    }
}`,
            blanks: ["items"],
            hints: ["This function adds list items to LazyColumn"]
        },
        {
            type: "fill-blank",
            question: "Add a key to items:",
            code: `items(
    items = users,
    ______ = { it.id }
) { user ->
    UserItem(user)
}`,
            blanks: ["key"],
            hints: ["This parameter helps track items"]
        }
    ],
    codeChallenge: {
        title: "Build a Contacts List",
        description: "Create a contacts list with section headers (A, B, C...) and contact items.",
        requirements: [
            "Group contacts by first letter of name",
            "Use stickyHeader for letter headers",
            "Display contact name and phone number",
            "Add proper spacing and padding",
            "Use keys for each item"
        ],
        starterCode: `import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

data class Contact(
    val id: Int,
    val name: String,
    val phone: String
)

@Composable
fun ContactsList(contacts: List<Contact>) {
    // TODO: Create a grouped contacts list with sticky headers
}`,
        solution: `import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

data class Contact(
    val id: Int,
    val name: String,
    val phone: String
)

@Composable
fun ContactsList(contacts: List<Contact>) {
    val grouped = contacts.sortedBy { it.name }.groupBy { it.name[0] }
    
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        grouped.forEach { (letter, contactList) ->
            stickyHeader {
                Text(
                    text = letter.toString(),
                    style = MaterialTheme.typography.titleMedium,
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(MaterialTheme.colorScheme.surface)
                        .padding(8.dp)
                )
            }
            
            items(
                items = contactList,
                key = { it.id }
            ) { contact ->
                ContactItem(contact)
            }
        }
    }
}

@Composable
fun ContactItem(contact: Contact) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Text(
            text = contact.name,
            style = MaterialTheme.typography.bodyLarge
        )
        Text(
            text = contact.phone,
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}`
    },
    badge: {
        icon: "📜",
        name: "List Master",
        description: "Mastered Lazy layouts"
    }
};