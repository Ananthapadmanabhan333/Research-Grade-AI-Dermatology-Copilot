import torch
import torch.nn as nn

class DermatologyClassifierEnsemble(nn.Module):
    def __init__(self, num_classes=8):
        super(DermatologyClassifierEnsemble, self).__init__()
        # Mocking architecture as requested
        # Real implementation would use timm.create_model for ViT, Swin, ConvNeXt, EfficientNet
        
        self.encoder1 = nn.Linear(3 * 224 * 224, 512) # Mock ViT-Large
        self.encoder2 = nn.Linear(3 * 224 * 224, 512) # Mock Swin Transformer
        self.encoder3 = nn.Linear(3 * 224 * 224, 512) # Mock ConvNeXt-Large
        self.encoder4 = nn.Linear(3 * 224 * 224, 512) # Mock EfficientNet-B5
        
        self.classifier = nn.Linear(512 * 4, num_classes)
        
    def forward(self, x):
        batch_size = x.shape[0]
        x_flat = x.view(batch_size, -1)
        
        # Ensembling mocked feature extractions
        f1 = torch.relu(self.encoder1(x_flat))
        f2 = torch.relu(self.encoder2(x_flat))
        f3 = torch.relu(self.encoder3(x_flat))
        f4 = torch.relu(self.encoder4(x_flat))
        
        features = torch.cat((f1, f2, f3, f4), dim=1)
        out = self.classifier(features)
        return out
