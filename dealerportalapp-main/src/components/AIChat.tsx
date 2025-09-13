import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User,
  Minimize2,
  Maximize2,
  HelpCircle,
  Package,
  FileText,
  TrendingUp
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface AIChatProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const AIChat = ({ isOpen, onToggle }: AIChatProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hello! I\'m your AI assistant. I can help you with orders, products, invoices, and general business questions. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickActions = [
    { icon: Package, label: "Check Product Stock", query: "How do I check product stock levels?" },
    { icon: FileText, label: "Order Status", query: "How can I track my order status?" },
    { icon: TrendingUp, label: "Sales Performance", query: "Show me my sales performance metrics" },
    { icon: HelpCircle, label: "Payment Terms", query: "What are my payment terms and credit limit?" }
  ];

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Product-related queries
    if (lowerMessage.includes('stock') || lowerMessage.includes('inventory')) {
      return "You can check product stock levels in the Product Catalogue section. Navigate to the catalogue, select a product, and you'll see current stock levels. For low stock items, consider placing an order soon to avoid stockouts.";
    }
    
    // Order-related queries
    if (lowerMessage.includes('order') || lowerMessage.includes('track')) {
      return "To track your orders, go to 'My Orders' section. You'll see all orders with their current status: Pending, Processing, Shipped, or Delivered. Each order has a tracking number for detailed shipment tracking.";
    }
    
    // Sales performance
    if (lowerMessage.includes('sales') || lowerMessage.includes('performance') || lowerMessage.includes('metrics')) {
      return "Your sales performance can be viewed in the 'Performance & KPIs' section. Here you'll find your monthly targets, achievements, territory rankings, and detailed analytics to help improve your business.";
    }
    
    // Payment and credit
    if (lowerMessage.includes('payment') || lowerMessage.includes('credit') || lowerMessage.includes('limit')) {
      return "Your payment terms and credit information are available in 'Dealer Details' and 'Statement of Accounts'. You can see your credit limit, outstanding balance, and payment history there.";
    }
    
    // Invoice queries
    if (lowerMessage.includes('invoice') || lowerMessage.includes('bill')) {
      return "All your invoices are available in the 'Invoices & Debit Notes' section. You can view pending payments, download invoices, and create debit notes for any discrepancies.";
    }
    
    // GST queries
    if (lowerMessage.includes('gst') || lowerMessage.includes('tax')) {
      return "Your GST information is stored in 'Dealer Details'. You can update your GST number, registration type, and other tax-related information there. Make sure it's always up to date for smooth transactions.";
    }
    
    // Promotions
    if (lowerMessage.includes('promotion') || lowerMessage.includes('discount') || lowerMessage.includes('offer')) {
      return "Current promotions and offers are available in the 'Trade Promotions' section. You can see active campaigns, seasonal offers, and special discounts applicable to your account.";
    }
    
    // General help
    if (lowerMessage.includes('help') || lowerMessage.includes('how') || lowerMessage.includes('?')) {
      return "I'm here to help! You can ask me about:\n• Product stock and catalogue\n• Order tracking and management\n• Invoice and payment queries\n• Performance metrics and KPIs\n• GST and tax information\n• Promotions and offers\n\nWhat specific area would you like help with?";
    }
    
    // Default response
    return "I understand you're asking about: \"" + userMessage + "\". Let me help you with that. For specific queries, you can:\n\n• Check the relevant section in your dashboard\n• Contact customer support for detailed assistance\n• Ask me more specific questions about products, orders, or account information\n\nWhat would you like to know more about?";
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(inputMessage),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1000 + Math.random() * 1000); // 1-2 second delay
  };

  const handleQuickAction = (query: string) => {
    setInputMessage(query);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={onToggle}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-primary shadow-lg hover:shadow-xl transition-all duration-200 z-50"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`shadow-xl border-0 transition-all duration-300 ${
        isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
      }`}>
        <CardHeader className="pb-3 bg-gradient-primary text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <CardTitle className="text-lg">AI Assistant</CardTitle>
              <Badge variant="secondary" className="text-xs bg-white/20 text-white border-0">
                Online
              </Badge>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMinimized(!isMinimized)}
                className="h-8 w-8 text-white hover:bg-white/20"
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggle}
                className="h-8 w-8 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-[calc(600px-80px)]">
            {/* Messages Area */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start gap-3 ${
                      message.type === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === 'user' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-secondary text-secondary-foreground'
                    }`}>
                      {message.type === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div className={`flex-1 max-w-[280px] ${
                      message.type === 'user' ? 'text-right' : 'text-left'
                    }`}>
                      <div className={`inline-block p-3 rounded-lg text-sm ${
                        message.type === 'user'
                          ? 'bg-primary text-primary-foreground rounded-br-none'
                          : 'bg-secondary text-secondary-foreground rounded-bl-none'
                      }`}>
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                
                {isLoading && (
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="flex-1 max-w-[280px]">
                      <div className="inline-block p-3 rounded-lg rounded-bl-none bg-secondary text-secondary-foreground text-sm">
                        <div className="flex items-center gap-1">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                            <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                            <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                          </div>
                          <span className="ml-2 text-xs">AI is thinking...</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Quick Actions */}
            {messages.length <= 1 && (
              <div className="p-4 border-t bg-muted/30">
                <p className="text-xs text-muted-foreground mb-3">Quick actions:</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickAction(action.query)}
                      className="h-auto p-2 flex flex-col items-center gap-1 text-xs"
                    >
                      <action.icon className="h-4 w-4" />
                      <span className="text-center leading-tight">{action.label}</span>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t">
              <div className="flex items-center gap-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about your business..."
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSendMessage}
                  size="icon"
                  disabled={!inputMessage.trim() || isLoading}
                  className="bg-gradient-primary"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Ask about products, orders, invoices, or account information
              </p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};