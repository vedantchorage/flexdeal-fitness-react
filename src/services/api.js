// API service - Replace with actual API calls when backend is ready
export const submitQuote = async (quoteData) => {
  try {
    // Simulate API call
    console.log('Submitting quote:', quoteData);
    
    // In production, use fetch to your PHP endpoint
    // const response = await fetch('http://localhost/FlexDeal/quote.php', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(quoteData)
    // });
    // return response.ok;
    
    // For demo, return true after delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  } catch (error) {
    console.error('Error submitting quote:', error);
    return false;
  }
};

export const submitContact = async (contactData) => {
  try {
    console.log('Submitting contact:', contactData);
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  } catch (error) {
    console.error('Error submitting contact:', error);
    return false;
  }
};