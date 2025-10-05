import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Web3 from "web3";
import ProductRegistryABI from "./ProductRegistryABI.json";
import "./App.css"; 
import Login from "./login";
import Signup from "./signup";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  const [productHash, setProductHash] = useState("");
  const [productName, setProductName] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [productDetails, setProductDetails] = useState(null);
  const [message, setMessage] = useState("");
  const [message2, setMessage2] = useState("");
  const [message3, setMessage3] = useState("");
  const animatedTextRef = useRef(null);
  const [users, setUsers] = useState([]); 
  const [isRegistered, setIsRegistered] = useState(false);

  const contractAddress = "0x4350a8bddbfabdc5fbef11bf4275b5d1b264cdbd";

  const handleAddUser = (newUser) => {
    setUsers([...users, newUser]);
  };

  const connectBlockchain = async () => {
    if (window.ethereum) {
      try {
        const web3Instance = new Web3(window.ethereum);
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setAccount(accounts[0]);
        setWeb3(web3Instance);

        const contractInstance = new web3Instance.eth.Contract(
          ProductRegistryABI,
          contractAddress
        );
        setContract(contractInstance);
        setMessage("Blockchain connected.");
        console.log("Blockchain connected:", { account: accounts[0], contractInstance });
      } catch (error) {
        setMessage("Error connecting to MetaMask.");
        console.error("Error connecting to blockchain:", error);
      }
    } else {
      alert("Please install MetaMask.");
    }
  };

  const registerProduct = async () => {
    if (!contract || !account) {
      setMessage("Please connect to the blockchain first.");
      return;
    }
    if (!productHash || !productName || !manufacturer) {
      setMessage("Please provide all the required information.");
      return;
    }

    try {
      setMessage("Registering product...");
      const receipt = await contract.methods
        .registerProduct(productName, manufacturer, productHash)
        .send({ from: account });
      console.log("Transaction receipt:", receipt);

      if (receipt.status) {
        setMessage(`Product "${productName}" registered successfully.`);
        const isAuthentic = await contract.methods.verifyProduct(productHash).call();
        setMessage(isAuthentic ? "Product is authentic." : "Product is fake.");
      } else {
        setMessage("Product registration failed.");
      }
    } catch (error) {
      console.error("Error registering product:", error);
      setMessage("Error registering product.");
    }
  };

  const checkWeb3Connection = async () => {
    if (!web3) {
      setMessage2("Web3 is not initialized. Please connect to a wallet.");
      return false;
    }
  
    const accounts = await web3.eth.getAccounts();
    if (!accounts || accounts.length === 0) {
      setMessage2("No accounts found. Please connect your wallet.");
      return false;
    }
  
    setMessage2("Connected to blockchain.");
    return true;
  };

  useEffect(() => {
    // Connect to MetaMask and initialize the contract once on component mount
    const initializeWeb3 = async () => {
      if (window.ethereum) {
        try {
          const web3Instance = new Web3(window.ethereum);
          const accounts = await web3Instance.eth.requestAccounts();
          const account = accounts[0];
          setWeb3(web3Instance);
          setAccount(account);
          console.log("Web3 initialized:", web3Instance);

          const contractInstance = new web3Instance.eth.Contract(
            ProductRegistryABI,
            contractAddress
          );
          setContract(contractInstance);
          setMessage2("Blockchain connected successfully.");
          console.log("Contract instance initialized:", contractInstance);
        } catch (error) {
          console.error("Error connecting to MetaMask:", error);
          setMessage2("Error connecting to MetaMask. Check console for details.");
        }
      } else {
        console.log("MetaMask is not installed.");
        setMessage2("Please install MetaMask to use this app.");
      }
    };
    initializeWeb3();
  }, [contractAddress]);

  // Fetch Product Details
  const getProductDetails = async () => {
    if (!contract || !account) {
      setMessage2("Connect to blockchain before fetching product details.");
      return;
    }
  
    if (!productHash) {
      setMessage2("Please enter a product hash.");
      return;
    }
  
    try {
      setMessage2("Fetching product details...");
      const details = await contract.methods.getProductDetails(productHash).call();
  
      if (details && details.name && details.manufacturer) {
        setProductDetails(details);
        setMessage2("Product details retrieved successfully.");
      } else {
        setMessage2("No product found with the given hash.");
      }
    } catch (error) {
      console.error("Failed to fetch product details:", error);
  
      // Check if the error message indicates "Product not found"
      if (error.message.includes("Product not found")) {
        setMessage2("Product not found. Please check the product hash.");
      } else {
        setMessage2("Error fetching product details. Check console for more info.");
      }
    }
  };
  
  const verifyProduct = async () => {
    if (!contract) {
      setMessage3("Please connect to the blockchain first.");
      return;
    }
    if (!productHash) {
      setMessage3("Please provide a valid product hash.");
      return;
    }
    try {
      setMessage3("Verifying product...");
      const isAuthentic = await contract.methods.verifyProduct(productHash).call();
      setMessage3(isAuthentic ? "Product is authentic." : "Product is fake.");
    } catch (error) {
      console.error("Error verifying product:", error);
      setMessage3("Error verifying product.");
    }
  };

  useEffect(() => {
    const words = ["AUTHENTICATION", "CONFIDENTIALITY", "BLOCKCHAIN"];
    let index = 0;

    const changeWord = () => {
      if (animatedTextRef.current) {
        animatedTextRef.current.textContent = words[index];
        index = (index + 1) % words.length;
      }
    };

    const intervalId = setInterval(changeWord, 3000);
    return () => clearInterval(intervalId);
  }, []);
  
 

  return (
  <Router>
    <Routes>
      <Route path="/" element={isAuthenticated ? (
        <div>
          <h1>Welcome to Product Registry</h1>
          
          {<div className="App">
      
      <button onClick={connectBlockchain} class="connect-wallet">
      
      
        {account ? `Connected: ${account.slice(0, 6)}...${account.slice(-4)}` : "Connect Wallet"}
      </button>

      <div className="action-buttons">
        <h2> </h2>

        <nav>
  <div class="left">
    <div class="title">FAKE PRODUCT DETECTION</div>
  </div>
  <div class="center">
    <ul>
      <li><a href="#1">Register Product</a></li>
      <li><a href="#2">Product Details</a></li>
      <li><a href="#4">Verify Product</a></li>
    </ul>
  </div></nav>
  
  <div class="text-container">
    <span class="static-text">WELCOME TO THE WORLD OF </span>
    <span id="animated-text" ref={animatedTextRef} class="animated-text"></span>
  </div>

  <script src="script.js"></script>
  


        {/* Register Product */}
         <section> 
         
        <div class="left-container">
         <div class="image-container">
         <img src="https://hbr.org/resources/images/article_assets/2016/11/R1701J_MOHAMED-1900x893.jpg" alt="Product Image" class="movedown"/>
         </div>

        <div class="form-container">
          <input
            type="text"
            placeholder="Enter Product Hash"
            value={productHash}
            onChange={(e) => setProductHash(e.target.value)}
          />
          <input 
            type="text"
            placeholder="Enter Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter Manufacturer"
            value={manufacturer}
            onChange={(e) => setManufacturer(e.target.value)}
          />
          <button onClick={registerProduct} class="register">Register Product</button>
          <p>{message}</p>
          
        </div>
        </div>

        <div class="credit-box">
  <div class="credit-content">
    <p>
      VERIFY YOUR PRODUCT HERE</p>

      <p>Verification of a product is a crucial step in the product development process. It involves checking that the product meets its specified requirements and functions correctly before it is released to the market. Here's a breakdown of the key aspects:</p>

<p>Verification: Ensures the product was built correctly according to design specifications. It answers the question, "Did we build the product right?"
Validation: Ensures the product meets the user needs and requirements. It answers the question, "Did we build the right product?"
Verification Activities:

Reviews: Systematic examination of documents, design, and code to ensure they meet the requirements. Examples include design reviews and code reviews.
Testing: Executing the product or its components to verify that they function as expected. This can include unit testing, integration testing, system testing, and acceptance testing.
Inspections: Detailed examination of the product to identify any defects or deviations from the requirements.
Walkthroughs: Guided review of the product or its documentation with stakeholders to verify compliance with requirements.
Types of Verification:

Static Verification: Involves reviewing and analyzing the product without executing it. Includes activities like inspections and reviews.
Dynamic Verification: Involves executing the product to observe its behavior and check its functionality. Includes activities like testing.
Verification Process:

Define Requirements: Clearly document the requirements that the product needs to meet.
Plan Verification: Develop a plan outlining the verification activities, methods, and criteria.
Perform Verification: Execute the planned activities, such as reviews and tests.
Document Results: Record the outcomes of verification activities, noting any issues or defects found.
Resolve Issues: Address any identified issues and re-verify to ensure they have been resolved.
Finalize: Ensure all verification activities are completed and documented before moving on to the next phase of development or release.
    </p>
    <p>
    The detection of fake products using blockchain technology plays a crucial role in ensuring product authenticity, combating counterfeiting, and maintaining trust in supply chains. Here’s an overview of how blockchain helps in detecting fake products:

1. Immutable Record of Product Data:
Blockchain creates a decentralized, immutable ledger where data can be securely recorded. Once product information is entered, it cannot be altered without consensus from the network.
For every product, key data (like origin, manufacturer details, product hash, etc.) is stored on the blockchain, creating a permanent record.
This immutability ensures that no one can tamper with the data, making it easier to verify if a product is genuine.
2. End-to-End Traceability:
Blockchain technology provides traceability across the entire supply chain — from raw material sourcing to manufacturing, distribution, and final delivery to customers.
Every step in the process is recorded as a transaction on the blockchain, allowing anyone to trace the history of a product back to its origin. This makes it very difficult for counterfeit products to be introduced into the supply chain without detection.
Consumers or supply chain stakeholders can scan product codes (such as a QR code linked to blockchain data) to instantly access the full history of the product.
3. Verification of Authenticity:
Each genuine product is assigned a unique identifier or a cryptographic hash that is linked to its record on the blockchain.
Counterfeiters are unable to replicate the blockchain record or the unique product identifier, meaning fake products cannot be verified as authentic.
Consumers, retailers, and manufacturers can verify the authenticity of products by simply checking the blockchain data.
    </p>
  </div>
</div>
        
        </section>

        {/* Get Product Details */}
 <section id="section2" className="section2">
  <div className="form-container2">
    {/* Image on the left side */}
    

    {/* Form container */}
    <div id="2" className="form-content">
      <input
        type="text"
        placeholder="Enter Product Hash"
        value={productHash}
        onChange={(e) => setProductHash(e.target.value)}
      />
      <button onClick={getProductDetails}>Get Product Details</button>
      <p>{message2}</p>
      
      
      {productDetails && (
        <div>
          <h3>Product Details</h3>
          <p>Name: {productDetails.name}</p>
          <p>Manufacturer: {productDetails.manufacturer}</p>
        </div>
      )}
    </div>
  </div>
</section>


        

        {/* Verify Product */}
        <section id="section4" class="section4">
        <div class="form-container3">
        <div id="4"></div>
          <input
            type="text"
            placeholder="Enter Product Hash"
            value={productHash}
            onChange={(e) => setProductHash(e.target.value)}
          />
          <button onClick={verifyProduct}>Verify Product</button>
          <p>{message3}</p>
          </div>
          
        </section>
        <section class="neeche"> 
          <p class="about">ABOUT US</p>
          <ul>
            <li>NIKHIL BHATI (RA2111003030407)</li>
            <li>VARTIKA BAJPAI (RA2111003030458)</li>
            <li>PARTH TOMAR (RA2111003030447)</li>
          </ul>
        </section>

        
      </div>
    </div>
  }
       </div>
          ) : isRegistered ? (
            // Show login if registered
            <Navigate to="/login" />
          ) : (
            // Show signup if not registered
            <Navigate to="/signup" />
          )
        }
      />
        <Route
          path="/signup"
          element={<Signup handleAddUser={handleAddUser} />}
        />
        <Route
          path="/login"
          element={<Login setIsAuthenticated={setIsAuthenticated} users={users} />}
        />
      </Routes>
    </Router>
  );
};
export default App;
